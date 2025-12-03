import Header from './components/Header';
import TextArea from './components/TextArea';

function App() {
  return (
    <main className=' lg:h-[calc(100vh-96px)] lg:mx-[225px] lg:mt-[var(--spacing-400)] lg:mb-[var(--spacing-800)]'>
      <Header />
      <TextArea />
    </main>
  );
}

export default App;
