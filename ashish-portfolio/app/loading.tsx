export default function Loading() {
  return (
    <div
      className="
      h-screen
      flex
      items-center
      justify-center
      "
    >
      <div
        className="
        h-12
        w-12
        rounded-full
        border-4
        border-indigo-500
        border-t-transparent
        animate-spin
        "
      />
    </div>
  );
}