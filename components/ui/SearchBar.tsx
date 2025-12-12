import React, { useState, useEffect } from 'react';
import { View, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { debounce } from '../../utils/helpers';

export interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  onClear?: () => void;
  debounceMs?: number;
  autoFocus?: boolean;
  showClearButton?: boolean;
  variant?: 'default' | 'rounded' | 'minimal';
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search...',
  onSearch,
  onClear,
  debounceMs = 300,
  autoFocus = false,
  showClearButton = true,
  variant = 'default',
}) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  // Debounced search function
  const debouncedSearch = React.useMemo(
    () =>
      debounce((searchQuery: string) => {
        onSearch(searchQuery);
      }, debounceMs),
    [onSearch, debounceMs]
  );

  useEffect(() => {
    debouncedSearch(query);
  }, [query, debouncedSearch]);

  const handleClear = () => {
    setQuery('');
    onClear?.();
  };

  const getContainerClasses = () => {
    const baseClasses = 'flex-row items-center px-4 py-3';
    const variantClasses = {
      default: 'bg-gray-100 border border-gray-200',
      rounded: 'bg-gray-100 rounded-full',
      minimal: 'bg-transparent border-b border-gray-300',
    };

    let classes = `${baseClasses} ${variantClasses[variant]}`;

    if (variant !== 'minimal') {
      classes += isFocused ? ' border-blue-500' : '';
    } else {
      classes += isFocused ? ' border-blue-500' : '';
    }

    return classes;
  };

  return (
    <View className={getContainerClasses()}>
      <Ionicons
        name="search"
        size={20}
        color={isFocused ? '#3B82F6' : '#6B7280'}
        style={{ marginRight: 12 }}
      />

      <TextInput
        className="flex-1 text-base text-gray-900"
        placeholder={placeholder}
        placeholderTextColor="#9CA3AF"
        value={query}
        onChangeText={setQuery}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        autoFocus={autoFocus}
        returnKeyType="search"
        onSubmitEditing={() => onSearch(query)}
      />

      {query.length > 0 && showClearButton && (
        <TouchableOpacity onPress={handleClear} style={{ marginLeft: 8 }}>
          <Ionicons name="close-circle" size={20} color="#6B7280" />
        </TouchableOpacity>
      )}
    </View>
  );
};
