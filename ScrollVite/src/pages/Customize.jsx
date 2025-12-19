import { useParams } from "react-router-dom";
import { DESIGN_REGISTRY } from "../designs/registry";
import WeddingForm from "../forms/WeddingForm";

export default function Customize() {
  const { designKey } = useParams();
  const design = DESIGN_REGISTRY[designKey];

  const DesignComponent = design.component;

  const handleSubmit = (formData) => {
    console.log("User data:", formData);
    // later: save to DB
  };

  return (
    <div style={{ display: "flex", gap: 20 }}>
      <WeddingForm onSubmit={handleSubmit} />
      <DesignComponent data={{}} />
    </div>
  );
}
