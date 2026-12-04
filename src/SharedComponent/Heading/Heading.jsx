function Heading(props) {
  const { text, borderHeight } = props;
  return (
    <div className="flex items-center">
      <div className={`border-b-2 border-accent ${borderHeight} flex-1 min-w-4`} />
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-6 sm:mb-8 py-3 sm:py-4 mx-2 sm:mx-3 shrink-0 max-w-full">
        {text}
      </h2>
      <div className={`border-b-2 border-accent ${borderHeight} flex-1 min-w-4`} />
    </div>
  );
}

export default Heading;
