"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function PrivacyPage() {
  const router = useRouter();
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@themodernrealtor.com";
  const supportPhone = process.env.NEXT_PUBLIC_SUPPORT_PHONE || "555-123-4567";
  const supportPhoneHref = `tel:${supportPhone.replace(/\D/g, "")}`;

  return (
    <div className="bg-gray-900 text-white p-6">
      <button
        onClick={(e) => {
          e.preventDefault();
          router.back();
        }}
        className="text-sm font-semibold leading-6 text-white m-2 p-2"
      >
        <span aria-hidden="true">&larr;</span> Back
      </button>
      <h1 className="text-2xl font-bold mb-4">Privacy Notice</h1>
      <p className="mb-4">
        To learn more about opting out on your mobile device, click here or, for
        users of our mobile apps, go to our Privacy & Data menu option and
        review your selections.
      </p>

      <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
      <p className="mb-4">
        Subject to applicable law, you may have certain rights to access,
        review, update, correct inaccuracies in, and/or port your personal data
        in our custody and control by submitting a request through the Modern
        Realtor Consumer Rights Request Form or by emailing or writing to us at
        How to Contact Us. For security purposes, we will verify your identity –
        in part by requesting certain information from you -- when you request
        to exercise your data privacy rights. For instance, you may need to
        provide your name and email address. For certain types of requests, we
        may also need to ask you for additional information to verify your
        identity.
      </p>
      <p className="mb-4">
        Once we have verified your identity (and your agent, as applicable), we
        will respond to your request as appropriate.
      </p>
      <ul className="list-disc list-inside mb-4">
        <li className="mb-2">
          <strong>The right to access and correction:</strong> You may have the
          right to access, correct and update your personal data at any time.
          Consumers may access and correct their personal data by following the
          instructions found in the “My Profile” or “Edit Your Profile” area of
          the Services where you registered or submitted personal data.
        </li>
        <li className="mb-2">
          <strong>The right to deletion:</strong> Under certain circumstances,
          you may have the right to request that we delete your data. If you
          wish to delete the personal data we hold about you, please let us know
          and we will take reasonable steps to respond to your request in
          accordance with applicable legal requirements. If the personal data is
          no longer needed for any purposes that justify its retention and we
          are not required by law to retain it, we will do what we can to
          delete, destroy or permanently de-identify it. Certain data may be
          exempt from such requests under applicable law. We may need certain
          types of data so that we can provide our Services to you. If you ask
          us to delete it, you may no longer be able to access or use our
          Services.
        </li>
        <li className="mb-2">
          <strong>The right to data portability:</strong> Under applicable laws,
          in addition to the general right of access described above, you may
          have, subject to certain exceptions, the right to (i) receive a copy
          of your personal data in a structured, commonly used and
          machine-readable format, (ii) transmit the data to another business or
          data controller, and (iii) depending on the circumstances, have us
          perform that transmission.
        </li>
      </ul>
      <p className="mb-4">
        If you have an online account with us, you may delete that account by
        logging in to your account at www.modernrealtor.homes, choosing the
        “Settings” menu option, then pressing the “Edit Profile” button, then
        clicking on the link for “Delete My Account”, and then confirming your
        selection.
      </p>
      <p className="mb-4">
        Professionals may access or correct their personal data by returning to
        the area of the Services where they registered and modifying their data
        there, or by contacting our Customer Care Center using the support
        contact details listed below, unless otherwise modified under a separate
        written agreement between the Company and the Professional. By
        contacting Customer Care to exercise these rights, Professionals
        expressly authorize Customer Care to access personal data and any
        associated data or accounts for the purposes of completing your
        requested access, corrections, and/or deletions.
      </p>

      <h2 className="text-xl font-semibold mb-2">California Privacy Rights</h2>
      <p className="mb-4">
        For additional information for residents of the State of California
        click here.
      </p>

      <h2 className="text-xl font-semibold mb-2">
        Other US States Privacy Rights
      </h2>
      <p className="mb-4">
        For additional information for residents of other U.S. states that
        provide their residents with certain rights with respect to personal
        data, click here.
      </p>

      <h2 className="text-xl font-semibold mb-2">
        Information for Visitors from Canada
      </h2>
      <p className="mb-4">
        For additional information about our privacy practices in Canada, please
        click here.
      </p>

      <h2 className="text-xl font-semibold mb-2">
        How We Protect Personal Data
      </h2>
      <p className="mb-4">
        We maintain administrative, technical and physical safeguards designed
        to protect the personal data we have about you against accidental,
        unlawful or unauthorized destruction, loss, alteration, access,
        disclosure or use. However, no data transmission or storage, or use of
        the Internet, can be guaranteed to be 100% secure.
      </p>

      <h2 className="text-xl font-semibold mb-2">Transfers of Personal Data</h2>
      <p className="mb-4">
        The Services are hosted in and managed from the United States. We may
        transfer the personal data we collect about you to another country,
        which may not be deemed to have the same data protection laws as the
        country in which you initially provided the data. Applicable laws in the
        United States and/or other countries may allow the courts, law
        enforcement and national security authorities to access your personal
        data when in such country.
      </p>
      <p className="mb-4">
        If you are a user located outside the United States or the country to
        which your data may be transferred, you understand (and, as permitted
        under applicable law, consent to) having any personal data processed in
        the United States and/or such country. When we transfer your data, we
        will protect that data as described in this Privacy Notice.
      </p>

      <h2 className="text-xl font-semibold mb-2">
        Links to Third-Party Sites, Apps and Services
      </h2>
      <p className="mb-4">
        For your convenience and information, our Services may provide links to
        third-party sites, apps and services that may be operated by companies
        not affiliated with Modern Realtor. These companies may have their own
        privacy notices or policies, which we strongly suggest you review. We
        are not responsible for the privacy practices of any non-Modern Realtor
        sites, apps or services.
      </p>

      <h2 className="text-xl font-semibold mb-2">
        Changes to Our Privacy Notice
      </h2>
      <p className="mb-4">
        From time to time, we may change our Privacy Notice to reflect changes
        to our privacy practices and Services. If we modify the Privacy Notice,
        we will update the “Last Modified Date” and the changes will be
        effective as of the date we post such Notice. For material changes, we
        will notify you by posting a prominent notice on our Services indicating
        at the top of the Privacy Notice when it was most recently updated or by
        other appropriate means, such as email through the email address you
        most recently provided to us.
      </p>

      <h2 className="text-xl font-semibold mb-2">How to Contact Us</h2>
      <p className="mb-4">
        If you have any questions or comments about this Privacy Notice or the
        manner in which we or our service providers treat your personal data,
        would like to exercise your choices, or would like us to update
        information we have about you or your preferences, please contact us as
        follows:
      </p>
      <address className="mb-4">
        Modern Realtor, Inc.
        <br />
        Denver, CO
        <br />
        Email:{" "}
        <a
          href={`mailto:${supportEmail}`}
          className="text-blue-500 hover:text-blue-600"
        >
          {supportEmail}
        </a>
        <br />
        Phone:{" "}
        <a
          href={supportPhoneHref}
          className="text-blue-500 hover:text-blue-600"
        >
          {supportPhone}
        </a>
      </address>
    </div>
  );
}
