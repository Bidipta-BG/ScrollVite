import { useParams, useNavigate } from "react-router-dom";
import { DESIGN_REGISTRY } from "../designs/registry";

export default function DesignDetails() {
  const { designKey } = useParams();
  const navigate = useNavigate();

  const design = DESIGN_REGISTRY[designKey];
  if (!design) return <p>Design not found</p>;

  const PreviewComponent = design.component;

  const sampleData = {
    bride_name: "Ananya",
    groom_name: "Rohit",
    venue: "Taj Palace",
    date: "12 Feb 2026",
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>{design.name}</h2>

      <PreviewComponent data={sampleData} />

      <button onClick={() => navigate(`/customize/${design.key}`)}>
        Customize this design
      </button>
    </div>
  );
}
