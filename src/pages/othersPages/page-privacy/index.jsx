import Header2 from "@/components/headers/Header2";

import Footer2 from "@/components/footers/Footer2";
import Breadcumb from "@/components/otherPages/Breadcumb";
import Privacy from "@/components/otherPages/Privacy";
import MetaComponent from "@/components/common/MetaComponent";
import Header5 from "@/components/headers/Header5";
import Footer5 from "@/components/footers/Footer5";
import { Link } from "react-router-dom";
const metadata = {
  title:
    "Privacy || Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
  description:
    "Lexend - Full-featured, professional-looking software, saas and startup reactjs template.",
};
export default function PrivacyPage() {
  return (
    <>
      <MetaComponent meta={metadata} />
      {/* <div className="uni-body page-wrapper panel bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100 home-6 bp-xs bp-sm bp-md bp-lg bp-xl bp-xxl-max dom-ready"> */}
      {/* <Header5 /> */}
      <div id="button-wrapper">
          <a href="/listr_website/"><button className="btn btn-primary">Back</button></a>
      </div>

      <Privacy />
      {/* <Footer5 /> */}
      {/* </div> */}
    </>
  );
}
