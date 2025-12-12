const path = require('path');

module.exports = function(babel) {
  const { types: t } = babel;

  return {
    name: 'babel-plugin-data-source',
    visitor: {
      JSXOpeningElement(nodePath, state) {
        // Only run in development mode
        if (process.env.NODE_ENV === 'production') {
          return;
        }

        // Get the current file path
        const filename = state.filename || state.file.opts.filename;
        if (!filename) {
          return;
        }

        // Skip node_modules files - but be more inclusive of user code
        if (filename.includes('node_modules')) {
          return;
        }

        // Get line and column from the node location
        const loc = nodePath.node.loc;
        let line = 0;
        let column = 0;
        
        if (loc && loc.start) {
          line = loc.start.line;
          column = loc.start.column;
        }

        // Calculate relative path from the project root
        const projectRoot = process.cwd();
        let relativePath = path.relative(projectRoot, filename);
        
        // For template files, make the path relative to the template directory
        if (relativePath.includes('packages/templates/app/')) {
          relativePath = relativePath.replace('packages/templates/app/', '');
        }

        // Create the data-source attribute value
        const dataSourceValue = `${relativePath};L${line};C${column + 1}`;

        // Check if data-source attribute already exists
        const existingDataSourceAttr = nodePath.node.attributes.find(attr => 
          t.isJSXAttribute(attr) && 
          t.isJSXIdentifier(attr.name) && 
          attr.name.name === 'data-source'
        );

        // Only add if it doesn't already exist
        if (!existingDataSourceAttr) {
          const elementName = nodePath.node.name?.name;
          
          // Check if this is a React Native component
          const isRNComponent = elementName && /^[A-Z]/.test(elementName) && 
            ['View', 'Text', 'TouchableOpacity', 'ScrollView', 'SafeAreaView', 'Pressable'].includes(elementName);

          // Debug logging
          if (filename.includes('Navigation.tsx')) {
            console.log(`[DEBUG] Element: ${elementName}, isRNComponent: ${isRNComponent}`);
          }

          if (isRNComponent) {
            // For React Native components, use dataSet prop
            const existingDataSet = nodePath.node.attributes.find(attr => 
              t.isJSXAttribute(attr) && t.isJSXIdentifier(attr.name) && attr.name.name === 'dataSet'
            );

            const sourceProperty = t.objectProperty(
              t.stringLiteral('source'),
              t.stringLiteral(dataSourceValue)
            );

            if (existingDataSet && t.isJSXExpressionContainer(existingDataSet.value)) {
              // Merge with existing dataSet
              if (t.isObjectExpression(existingDataSet.value.expression)) {
                existingDataSet.value.expression.properties.push(sourceProperty);
              } else {
                // Existing dataSet is not an object, create a new one with spread
                existingDataSet.value.expression = t.objectExpression([
                  t.spreadElement(existingDataSet.value.expression),
                  sourceProperty
                ]);
              }
            } else {
              // Create new dataSet prop
              const dataSetAttribute = t.jsxAttribute(
                t.jsxIdentifier('dataSet'),
                t.jsxExpressionContainer(
                  t.objectExpression([sourceProperty])
                )
              );
              nodePath.node.attributes.push(dataSetAttribute);
            }
          } else {
            // For non-RN components (like SVG), use data-source directly
            const dataSourceAttribute = t.jsxAttribute(
              t.jsxIdentifier('data-source'),
              t.stringLiteral(dataSourceValue)
            );
            nodePath.node.attributes.push(dataSourceAttribute);
          }
        }
      },
    },
  };
};