import DraggableBox from "./components/DraggableBox";
import HoverLinkedScale from "./components/HoverLinkedScale";
import SpringAnimatedPosition from "./components/SpringAnimatedPosition";
import DynamicRotation from "./components/DynamicRotation";

const App = () => {
  return (
    <section className="h-screen flex justify-center items-center bg-[#0d1017]">
      <DraggableBox />
      <HoverLinkedScale />
      <SpringAnimatedPosition />
      <DynamicRotation />
    </section>
  );
};

export default App;
