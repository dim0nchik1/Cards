import Cart from "./Cart";
import './App.css';

function App() {
  return (
    <>
        <img
            src={"https://i.pinimg.com/474x/5b/cc/de/5bccde9918e17ca3b2926a2b21a113cf.jpg"}
            className="card-img-top"
            alt={"imG cap"}/>
        <Cart title={"Card title"}
            text={"Some quick example text to build on the card title and make up the bulk of the card's content."}
      />

        <Cart
            title={"Special title treatment"}
            text={
                "With supporting text below as a natural lead-in to additional content."
            }
        />
    </>
  );
}

export default App;
