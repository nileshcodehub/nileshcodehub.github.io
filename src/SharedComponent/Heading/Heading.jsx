function Heading(props) {
  const { text, borderHeight } = props;
  return (
    <div className="flex items-center">
      <div className={`border-b-2 border-primary ${borderHeight} w-full`} />
      <h2 className="font-headline-md text-headline-md text-center mb-8 px-4 min-w-max label-mono">
        {text}
      </h2>
      <div className={`border-b-2 border-primary ${borderHeight} w-full`} />
    </div>
  );
}

export default Heading;
