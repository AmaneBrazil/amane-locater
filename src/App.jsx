import Header from './Components/Header/Header.jsx';
import MarkersProvider from './Providers/MarkersProvider.jsx';
import Main from './Components/Main.jsx';

import './App.css';



function App() {

    return (
        <MarkersProvider>
            <Header />
            <Main />
        </MarkersProvider>
  )
}

export default App
