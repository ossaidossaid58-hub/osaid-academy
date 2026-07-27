function PageTemplate({ title }) {
  return (
    <div className="min-h-screen bg-[#081B33] text-white flex items-center justify-center">
      <h1 className="text-5xl font-bold">{title}</h1>
    </div>
  );
}

export default PageTemplate;