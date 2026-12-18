import { Link } from "react-router-dom";
import { useTitle } from "../components/Layout";

export default function NotFound() {
  useTitle("Not found");
  return (
    <div className="page narrow">
      <h1>This path does not lead anywhere.</h1>
      <Link className="pill solid dark" to="/">
        Back home
      </Link>
    </div>
  );
}
