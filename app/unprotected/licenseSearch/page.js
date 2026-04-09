"use client";

import BackButton from "@/app/components/other/BackButton";
import Link from "next/link";

function classNames(...classes) {
  return classes.filter(Boolean).join(" ");
}

let statesArray = [
  {
    id: 1,
    name: "Alabama",
    url: `https://arec.alabama.gov/apps/LicenseSearch`,
  },
  {
    id: 2,
    name: "Alaska",
    url: `https://www.alaskarealestate.com/Search/Professional/Search.aspx`,
  },
  {
    id: 3,
    name: "Arizona",
    url: `https://services.azre.gov/PdbWeb/IndividualLicense/SearchIndividualLicenses`,
  },
  {
    id: 4,
    name: "Arkansas",
    url: `https://www.ark.org/arec_renewals/index.php/search/agent`,
  },
  {
    id: 5,
    name: "California",
    url: `https://www2.dre.ca.gov/PublicASP/pplinfo.asp`,
  },
  {
    id: 6,
    name: "Colorado",
    url: `https://apps2.colorado.gov/dre/licensing/lookup/licenselookup.aspx`,
  },
  {
    id: 7,
    name: "Connecticut",
    url: `https://www.elicense.ct.gov/Lookup/LicenseLookup.aspx`,
  },
  {
    id: 8,
    name: "Delaware",
    url: `https://delpros.delaware.gov/OH_VerifyLicense`,
  },
  {
    id: 9,
    name: "Florida",
    url: `https://www.myfloridalicense.com/wl11.asp?mode=0&SID=`,
  },
  {
    id: 10,
    name: "Georgia",
    url: `https://ata.grec.state.ga.us/Account/Search`,
  },
  {
    id: 11,
    name: "Hawaii",
    url: `https://mypvl.dcca.hawaii.gov/public-license-search/`,
  },
  { id: 12, name: "Idaho", url: `https://edopl.idaho.gov/OnlineServices/_/#1` },
  {
    id: 13,
    name: "Illinois",
    url: `https://online-dfpr.micropact.com/lookup/licenselookup.aspx`,
  },
  { id: 14, name: "Indiana", url: `https://mylicense.in.gov/everification/` },
  { id: 15, name: "Iowa", url: `https://ia-plb.my.site.com/LicenseSearchPage` },
  {
    id: 16,
    name: "Kansas",
    url: `https://licensing.ks.gov/verification_krec/`,
  },
  { id: 17, name: "Kentucky", url: `https://oop.ky.gov/` },
  { id: 18, name: "Louisiana", url: `https://portal.lrec.gov/Public/Search` },
  {
    id: 19,
    name: "Maine",
    url: `https://www.maine.gov/pfr/consumer/licensee-search`,
  },
  { id: 20, name: "Maryland", url: `https://labor.maryland.gov/pq/` },
  {
    id: 21,
    name: "Massachusetts",
    url: `https://www.mass.gov/how-to/check-an-occupational-board-license`,
  },
  {
    id: 22,
    name: "Michigan",
    url: `https://aca-prod.accela.com/MILARA/GeneralProperty/PropertyLookUp.aspx?isLicensee=Y&TabName=APO`,
  },
  {
    id: 23,
    name: "Minnesota",
    url: `https://mn.gov/commerce/licensing/license-lookup/`,
  },
  {
    id: 24,
    name: "Mississippi",
    url: `https://www.mrec2.webapps.ms.gov/publicview/mrecPublicSelectLicenseType.aspx?Div=MREC`,
  },
  {
    id: 25,
    name: "Missouri",
    url: `https://pr.mo.gov/realestate-licensee-search.asp`,
  },
  {
    id: 26,
    name: "Montana",
    url: `https://ebizws.mt.gov/PUBLICPORTAL/searchform?mylist=licenses`,
  },
  {
    id: 27,
    name: "Nebraska",
    url: `https://nrec.igovsolution.net/online/Verification/Individual`,
  },
  {
    id: 28,
    name: "Nevada",
    url: `https://red.prod.secure.nv.gov/Lookup/LicenseLookup.aspx`,
  },
  {
    id: 29,
    name: "New Hampshire",
    url: `https://forms.nh.gov/licenseverification/`,
  },
  {
    id: 30,
    name: "New Jersey",
    url: `https://www-dobi.nj.gov/DOBI_LicSearch/`,
  },
  {
    id: 31,
    name: "New Mexico",
    url: `https://nmrldlpi.my.site.com/bcd/s/rld-public-search?language=en_US`,
  },
  {
    id: 32,
    name: "New York",
    url: `https://appext20.dos.ny.gov/nydos/selSearchType.do`,
  },
  {
    id: 33,
    name: "North Carolina",
    url: `https://license.ncrec.gov/ncrec/oecgi3.exe/O4W_LIC_SEARCH_NEW`,
  },
  {
    id: 34,
    name: "North Dakota",
    url: `https://services.realestatend.org/directory/`,
  },
  {
    id: 35,
    name: "Ohio",
    url: `https://elicense3.com.ohio.gov/Lookup/LicenseLookup.aspx`,
  },
  {
    id: 36,
    name: "Oklahoma",
    url: `https://orec.us.thentiacloud.net/webs/orec/register/#`,
  },
  {
    id: 37,
    name: "Oregon",
    url: `https://orea.elicense.micropact.com/Lookup/LicenseLookup.aspx`,
  },
  {
    id: 38,
    name: "Pennsylvania",
    url: `https://www.pa.gov/en/services/dos/verify-a-professional-or-occupational-license.html`,
  },
  {
    id: 39,
    name: "Rhode Island",
    url: `https://elicensing.ri.gov/Lookup/LicenseLookup.aspx`,
  },
  {
    id: 40,
    name: "South Carolina",
    url: `https://verify.llronline.com/LicLookup/Rec/Rec.aspx?div=19&AspxAutoDetectCookieSupport=1`,
  },
  {
    id: 41,
    name: "South Dakota",
    url: `https://sdrec.sd.gov/registration/licenseelist.aspx`,
  },
  { id: 42, name: "Tennessee", url: `https://search.cloud.commerce.tn.gov/` },
  {
    id: 43,
    name: "Texas",
    url: `https://www.trec.texas.gov/apps/license-holder-search/index.php?lic_name=&lic_hp=&industry=Real+Estate`,
  },
  { id: 44, name: "Utah", url: `https://secure.utah.gov/rer/relv/search.html` },
  {
    id: 45,
    name: "Vermont",
    url: `https://secure.professionals.vermont.gov/prweb/PRServletCustom/app/NGLPGuestUser_/V9csDxL3sXkkjMC_FR2HrA*/!STANDARD?UserIdentifier=LicenseLookupGuestUser`,
  },
  {
    id: 46,
    name: "Virginia",
    url: `https://www.dpor.virginia.gov/LicenseLookup`,
  },
  {
    id: 47,
    name: "Washington",
    url: `https://professions.dol.wa.gov/s/license-lookup`,
  },
  { id: 48, name: "West Virginia", url: `https://www.arello.com/` },
  { id: 49, name: "Wisconsin", url: `https://licensesearch.wi.gov/` },
  { id: 50, name: "Wyoming", url: `https://online.wyrec.org/#/verifylicense` },
];

export default function LicenseSearch() {
  return (
    <div className="bg-gray-900 h-screen">
      <div className="p-8 m-8">
        <BackButton />
        <div className="  px-4 sm:px-0">
          <h3 className="text-base font-semibold leading-7 text-white">
            License URL
          </h3>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-gray-400">
            Click the URL for your state&apos;s license search page below. Find
            your license information and copy the URL. Paste the URL into the
            information field labeled &quot;License URL&quot; on the previous
            page.{" "}
            <Link
              target="_blank"
              className="mt-3 text-sm leading-6 text-blue-500 hover:text-blue-600"
              href={`/unprotected/getHelp`}
            >
              Need help? Let us know and we&apos;ll reach out ASAP.
            </Link>
          </p>
        </div>
        <div className="mt-6 border-t border-white/10">
          <dl className="divide-y divide-white/10">
            {statesArray.map((state) => {
              return (
                <div
                  key={state.id}
                  className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0"
                >
                  <dt className="text-sm font-medium leading-6 text-white">
                    {state.name}
                  </dt>
                  <dd className="mt-1 text-sm leading-6 text-gray-400 sm:col-span-2 sm:mt-0">
                    <Link
                      target="_blank"
                      className="mt-3 text-sm leading-6 text-gray-300 hover:text-blue-500"
                      href={state.url}
                    >
                      {state.url}
                    </Link>
                  </dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </div>
  );
}
