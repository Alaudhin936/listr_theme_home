import Header2 from "@/components/headers/Header2";

import Footer2 from "@/components/footers/Footer2";
import Breadcumb from "@/components/otherPages/Breadcumb";
import Privacy from "@/components/otherPages/Privacy";
import MetaComponent from "@/components/common/MetaComponent";
import Header5 from "@/components/headers/Header5";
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
        <div id="wrapper" className="wrap">
          <Breadcumb />
          <Privacy />
        </div>
        <Footer2 />
      {/* </div> */}
    </>
  );
}
