type TagProps = {
  tag: string;
  callback?: (tag: string) => void;
  color?: string;
};

const Tag = ({ tag, callback, color = "bg-green-100" }: TagProps) => {
  return (
    <div
      onClick={callback ? () => callback(tag) : undefined}
      className={`${color} rounded-xl mr-3 mt-1 cursor-pointer`}
      style={{ padding: "3px" }}
    >
      {tag.charAt(0).toUpperCase() + tag.substring(1)}
    </div>
  );
};

export default Tag;
