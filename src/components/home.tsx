function Home() {
  console.log('Hello React!');
  function handleClick() {
    window.alert('Hello!');
    console.log('Hello Click');
  }
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 p-4 text-white">
      <h1 className="mb-4 text-5xl font-bold">React + TypeScript + Tailwind + Vite</h1>
      <p className="mb-6 text-lg text-gray-300">
        This app is using your current TypeScript configuration and Vite setup.
      </p>
      <button
        onClick={handleClick}
        className="rounded-md bg-blue-600 px-6 py-3 font-medium text-white transition hover:bg-blue-700"
      >
        Click Me
      </button>
    </div>
  );
}

export default Home;
