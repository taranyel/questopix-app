import { Container } from "src/components/ui/Container";
import { PrimaryButton } from "src/components/ui/Button";
import { Stage } from "src/components/ui/pages/landing/editor/Stage";
import { EditorHeader } from "src/components/ui/pages/landing/editor/EditorHeader";

const NewGamePage = () => {
  return (
    <div className="w-full h-full bg-gradient-to-b from-background-secondary to-background-primary flex flex-col">
      <Container>
        <EditorHeader />
        <Stage />
        <Stage />
        <Stage />
      </Container>
      <div className="flex justify-center mt-auto mb-20 ">
        <PrimaryButton className="mt-10">Přidat stanoviště</PrimaryButton>
      </div>
    </div>
  );
};

export default NewGamePage;
