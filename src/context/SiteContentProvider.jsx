import { defaultSiteContent } from "../services/siteContentService";

import SiteContentContext from "./SiteContentContext";

const value = {
  ...defaultSiteContent,
  loading: false,
  error: "",
};

function SiteContentProvider({ children }) {
  return (
    <SiteContentContext.Provider value={value}>
      {children}
    </SiteContentContext.Provider>
  );
}

export default SiteContentProvider;
