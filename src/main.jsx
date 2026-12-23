import { createRoot } from 'react-dom/client';

const root = createRoot(document.getElementById('root'));

function MyContent() {
  return <h1>Intro to react</h1>;
}

root.render(
  <div>
    <MyContent />
  </div>
);
