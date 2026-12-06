import type { SubmitEvent } from "react";

interface SearchFieldProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchField = (props: SearchFieldProps) => {
  const { onChange, value } = props;

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={value}
        className="border py-2 px-4"
        type="text"
        placeholder="Type to search"
        onChange={(e) => onChange(e.target.value)}
        aria-label="search field"
      />
    </form>
  );
};

export default SearchField;
