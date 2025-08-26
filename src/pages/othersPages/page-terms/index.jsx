import Header2 from "@/components/headers/Header2";

import Footer2 from "@/components/footers/Footer2";
import Breadcumb from "@/components/otherPages/Breadcumb";
import Terms from "@/components/otherPages/Terms";
import MetaComponent from "@/components/common/MetaComponent";
import Footer5 from "@/components/footers/Footer5";
import { Link } from "react-router-dom";
const metadata = {
  title:
    "Terms || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function TermsPage() {
  return (
    <>
      <MetaComponent meta={metadata} />

      <div id="button-wrapper">
        <a href="/listr_website/"><button className="btn btn-primary">Back</button></a>
      </div>

      <Terms />

    </>
  );
}
