import React from 'react';
import { Input } from '../../atoms/input';
import { Button } from '../../atoms/button';
import { Icon } from '../../atoms/icon';

interface SearchBarProps {
  placeholder?: string;
  onSearch: (query: string) => void;
  value?: string;
  className?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search...',
  onSearch,
  value = '',
  className = '',
}) => {
  const [query, setQuery] = React.useState(value);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form onSubmit={handleSubmit} className={`flex gap-2 ${className}`}>
      <div className="flex-1">
        <Input
          type="search"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <Button type="submit" variant="primary">
        <Icon name="search" size="sm" />
        Search
      </Button>
    </form>
  );
};