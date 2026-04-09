"use client";
import { useRouter } from "next/navigation";
import React from "react";

export default function Terms() {
  const router = useRouter();
  const supportEmail =
    process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@themodernrealtor.com";

  return (
    <div className="bg-gray-900 min-h-screen">
      <button
        onClick={(e) => {
          e.preventDefault();
          router.back();
        }}
        className="text-sm font-semibold leading-6 text-white m-2 p-2"
      >
        <span aria-hidden="true">&larr;</span> Back
      </button>
      <div className="container mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Welcome to Modern Realtor</h1>
        <p className="mb-4">
          Modern Realtor allows users to locate and evaluate proposals from
          independent third-party real estate agents. Users agree to supply
          Modern Realtor with information about themselves and the property they
          want to sell. Modern Realtor will use this information within Modern
          Realtor and will provide certain details on an anonymous or
          non-anonymous basis depending on the Modern Realtor service to third
          parties who are, in most cases, appropriate members of its real estate
          agent network. Users may also agree to have the information he/she has
          supplied to Modern Realtor forwarded to real estate or other
          third-party professionals referred by Modern Realtor. As Modern
          Realtor uses email, on a regular basis, to provide Modern Realtor
          services, all Modern Realtor users must consent to receive email from
          Modern Realtor to register for Modern Realtor services. Users also
          agree to receive calls and texts from Modern Realtor when using Modern
          Realtor&apos;s services. Modern Realtor users will also be required to
          consent to receive emails from third parties if the Modern Realtor
          service requested requires services from a third parties (for example,
          a local real estate agent).
        </p>
        <p className="mb-4">
          Modern Realtor refers real estate agents to users, but Modern Realtor
          does not engage in actual real estate broker services. Real estate
          brokerage activities are performed by local real estate agents that
          have been referred to you by Modern Realtor. The terms of any
          agreement between a real estate agent and users are not endorsed,
          recommended or otherwise known to or by Modern Realtor.
        </p>
        <p className="mb-4">
          Modern Realtor may from time to time offer eligible Users promotional
          opportunities to incentivize use of Modern Realtor&apos;s services
          within a particular time frame. These opportunities may include but
          are not limited to discounts, rebates, gift certificates, points or
          other incentives that are only available to Users who use a Modern
          Realtor affiliated real estate agent to buy or sell a home. User
          eligibility for a particular promotion will be defined in the terms of
          each promotion. Not all users may be eligible to receive all
          promotional opportunities.
        </p>
        <h2 className="text-xl font-semibold mb-2">
          Acceptance of the Terms of Use
        </h2>
        <p className="mb-4">
          These terms of use are entered into by and between You and Modern
          Realtor, Inc. (&quot;Modern Realtor,&quot; &quot;we,&quot;
          &quot;us&quot;, or &quot;our&quot;). The following terms and
          conditions, together with any documents they expressly incorporate by
          reference (collectively, the &quot;Terms of Use&quot;), govern your
          access to and use of our website, accessible at
          https://www.modernrealtor.homes/ (the &quot;Site&quot;), and our
          mobile application (the &quot;Mobile App&quot;) including any content,
          functionality, and services offered on or through the Site or Mobile
          App (collectively, the &quot;Services&quot;), whether as a guest or a
          registered user.
        </p>
        <p className="mb-4">
          THIS AGREEMENT CONTAINS A MANDATORY INDIVIDUAL ARBITRATION AND CLASS
          ACTION/JURY TRIAL WAIVER PROVISION THAT REQUIRES THE USE OF
          ARBITRATION ON AN INDIVIDUAL BASIS TO RESOLVE DISPUTES, RATHER THAN
          JURY TRIALS OR CLASS ACTIONS, AND ALSO LIMITS THE REMEDIES AVAILABLE
          TO YOU IN THE EVENT OF A DISPUTE.
        </p>
        <p className="mb-4">
          Please read the Terms of Use carefully before you start to use the
          Services. By downloading and/or using the Services, you accept and
          agree to be bound and abide by these Terms of Use and our Privacy
          Policy, which can found be at https://www.modernrealtor.com/re/privacy
          and is incorporated in these Terms of Use by reference. If you do not
          want to agree to these Terms of Use or the Privacy Policy, you must
          not access or use the Services.
        </p>
        <p className="mb-4">
          The Services are offered and available to users who are 18 years of
          age or older and reside in the United States or any of its territories
          or possessions. By using the Services, you represent and warrant that
          you are of legal age to form a binding contract with Modern Realtor
          and meet all of the foregoing eligibility requirements. If you do not
          meet all of these requirements, you must not access or use the
          Services.
        </p>
        <h2 className="text-xl font-semibold mb-2">
          Changes to the Terms of Use
        </h2>
        <p className="mb-4">
          We may revise and update these Terms of Use from time to time in our
          sole discretion. All changes are effective immediately when we post
          them and apply to all access to and use of the Services thereafter.
          However, any changes to the dispute resolution provisions set out in
          Governing Law and Jurisdiction will not apply to any disputes for
          which the parties have actual notice before the date the change is
          posted on the Services.
        </p>
        <h2 className="text-xl font-semibold mb-2">
          Equal Housing Opportunity
        </h2>
        <p className="mb-4">
          We are pledged to the letter and spirit of U.S. policy for the
          achievement of equal housing opportunity throughout the United States.
          We encourage and support an affirmative advertising and marketing
          program in which there are no barriers to obtaining housing because of
          race, color, religion, sex, handicap, familial status, or national
          origin.
        </p>
        <h2 className="text-xl font-semibold mb-2">
          Accessing the Services and Account Security
        </h2>
        <p className="mb-4">
          We reserve the right to withdraw or amend the Services, and any
          service or material we provide on the Services, in our sole discretion
          without notice. We will not be liable if for any reason all or any
          part of the Services is unavailable at any time or for any period.
          From time to time, we may restrict access to some parts of the
          Services, or the entire Services, to users, including registered
          users.
        </p>
        <p className="mb-4">You are responsible for both:</p>
        <ul className="list-disc list-inside mb-4">
          <li>
            Making all arrangements necessary for you to have access to the
            Services.
          </li>
          <li>
            Ensuring that all persons who access the Services through your
            internet connection are aware of these Terms of Use and comply with
            them.
          </li>
        </ul>
        <p className="mb-4">
          To access the Services or some of the resources it offers, you may be
          asked to provide certain registration details or other information. It
          is a condition of your use of the Services that all the information
          you provide on the Services is correct, current, and complete. You
          agree that all information you provide to register with this Services
          or otherwise, including, but not limited to, through the use of any
          interactive features on the Services, is governed by our Privacy
          Policy, and you consent to all actions we take with respect to your
          information consistent with our Privacy Policy.
        </p>
        <p className="mb-4">
          If you choose, or are provided with, a username, password, or any
          other piece of information as part of our security procedures, you
          must treat such information as confidential, and you must not disclose
          it to any other person or entity. You also acknowledge that your
          account is personal to you and agree not to provide any other person
          with access to the Services or portions of the Services using your
          username, password, or other security information. You agree to notify
          us immediately of any unauthorized access to or use of your username
          or password or any other breach of security. You also agree to ensure
          that you exit from your account at the end of each session. You should
          use particular caution when accessing your account from a public or
          shared computer so that others are not able to view or record your
          password or other personal information.
        </p>
        <p className="mb-4">
          We have the right to disable any user name, password, or other
          identifier, whether chosen by you or provided by us, at any time in
          our sole discretion for any or no reason, including if, in our
          opinion, you have violated any provision of these Terms of Use.
        </p>
        <p className="mb-4">
          You may cancel your account and membership to the Services at any time
          for any reason by delivering a written notice by email to
          {supportEmail} with the subject line “Membership Termination Request.”
        </p>
        <h2 className="text-xl font-semibold mb-2">
          User Obligations (Buyer/Seller)
        </h2>
        <p className="mb-4">
          By completing your registration with ModernRealtor.com as a potential
          home buyer/seller, you agree that:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>
            you are of legal age and are otherwise capable of forming a legally
            binding contract;
          </li>
          <li>
            you are interested in buying and selling property located in the
            United States of America;
          </li>
          <li>
            Modern Realtor may request (and you agree to provide promptly),
            receive, copy and review your real property transaction and/or
            settlement documents and you agree to respond to requests for
            updates involving any contact with a real estate agent introduced by
            Modern Realtor;
          </li>
          <li>
            you acknowledge that Modern Realtor recommends your independent use
            of all appropriate government, public, consumer and other agencies
            or sources to verify a real estate agent&apos;s license status and
            background as ModernRealtor.com, makes no representations and/or
            warranties about any real estate agent that may use the Modern
            Realtor service;
          </li>
          <li>
            you do not have an exclusive contractual or other arrangement with
            any real estate agent;
          </li>
          <li>
            you represent that you are not licensed as a real estate agent or
            broker;
          </li>
          <li>
            you agree to be contacted by Modern Realtor via email or other means
            as described herein, and by third parties for services you have
            requested; and,
          </li>
          <li>
            as a seller (if applicable), you are not bound to accept any of the
            proposals submitted. Proposals are not binding offers and are not
            intended to create a contractual or agency relationship between you
            and the real estate agent.
          </li>
        </ul>
        <p className="mb-4">
          If required by the terms of the Modern Realtor service requested by
          User, you authorize Modern Realtor to forward your information to its
          network of real estate agents according to the terms of the Modern
          Realtor service that you use.
        </p>
        <p className="mb-4">
          Any endorsements posted by a real estate agent through the Modern
          Realtor customer review program are the sole responsibility of the
          real estate agents. Modern Realtor disclaims any liability arising
          from and the accuracy of any endorsements posted by real estate
          agents. It is your responsibility as a buyer or seller to evaluate the
          nature of any endorsement posted by any real estate agent and to be
          aware that endorsements might not reflect the actual quality of
          service that you may receive from a real estate agent.
        </p>
        <h2 className="text-xl font-semibold mb-2">
          User Obligations (Real Estate Agents)
        </h2>
        <p className="mb-4">
          Modern Realtor offers services targeted to real estate agents. To
          receive these services, real estate agents must accurately complete a
          registration for a desired service. Real estate agents agree to obtain
          any required broker approval prior to participation in any Modern
          Realtor service, and be registering with Modern Realtor, you expressly
          represent and warrant that all such permissions have been obtained.
          Your registration with Modern Realtor and/or use of Modern
          Realtor&apos;s services constitutes your agreement to these Terms of
          Service.
        </p>

        <p className="mb-4">
          By completing your registration with the Services as a real estate
          agent, you agree that:
        </p>
        <ul className="list-disc list-inside mb-4">
          <li>
            You are of legal age and are otherwise capable of forming a legally
            binding contract; and have obtained all necessary permissions within
            your business (if applicable) to participate in the Modern Realtor
            Services;
          </li>
          <li>
            You are an individual person (not a company or other association);
          </li>
          <li>
            All information you submit to Modern Realtor or pursuant to a Modern
            Realtor service is accurate and complete and that you will maintain
            and promptly update such profile, proposal(s), offer(s),
            endorsement(s) or other information supplied to Modern Realtor or to
            users to ensure accuracy at all times;
          </li>
          <li>
            You agree to be contacted via email, phone or text by Modern
            Realtor, and third parties if relevant, regarding Modern
            Realtor&apos;s services;
          </li>
          <li>
            You have acquired and will maintain appropriate insurance coverage
            and have complied with all real estate licensing and regulatory
            requirements applicable to real estate agents in the areas for which
            you have requested Modern Realtor service;
          </li>
          <li>
            You will not use or attempt to use any facility provided by Modern
            Realtor wholly or partly in order to provide you with Information
            concerning the commissions, fees, prices, or other terms offered by
            other real estate agents;
          </li>
          <li>
            You will not refer Modern Realtor supplied referrals to any other
            person; and,
          </li>
          {/* <li>
            You have secured and will maintain any required supervising
            broker&apos;s authorization and payment of a fee that will be
            incurred by virtue of your use of this Modern Realtor service, if
            you are a licensed real estate salesperson, broker associate or
            other non-supervising broker real estate agent legally permitted to
            conduct or participate in certain real property transactions in your
            state of residence or employment but subject to broker oversight.
          </li> */}
        </ul>
        <p className="mb-4">
          You hereby grant Modern Realtor permission to email or display your
          Profile and such other information as may be supplied by you to Modern
          Realtor on or from the Services and such other partner and affiliate
          websites as Modern Realtor shall deem advisable in its sole
          determination for marketing purposes.
        </p>
        {/* <p className="mb-4">
          If you choose to use the Modern Realtor photography service for your
          magazine style profile, you recognize that Modern Realtor holds all
          right, title, and interest in and copyright rights to the resulting
          images as a work for hire under our contract with our photographers.
        </p> */}
        <p className="mb-4">
          Real estate agent will make best efforts to follow up on all referrals
          generated through the Services, thus reinforcing Modern Realtor&apos;s
          and its partners&apos; reputations. The real estate agent will take
          commercially reasonable efforts to respond to each referral within
          eight (8) hours or let Modern Realtor know within that time frame of
          their inability to meet this minimum service standard. If the real
          estate agent does not meet this service standard, Modern Realtor may
          reassign, in its sole discretion, any unserviced referrals to another
          real estate agent. The real estate agent may not redistribute or
          resell any Modern Realtor referrals without prior written permission
          from Modern Realtor. Real estate agent acknowledges that not all
          referrals will result in benefit to the real estate agent, and that
          ongoing cultivation and prospecting of these referrals may be
          required. Real estate agent realizes that referrals received through
          the Services may be consumers who have previously used and/or are
          currently using other Internet real estate sites and services,
          including but not limited to Modern Realtor, to help them in the home
          selling and/or buying process.
        </p>
        <h2 className="text-xl font-semibold mb-2">
          Your Comments and Concerns
        </h2>
        <p className="mb-4">
          The Services are operated by Modern Realtor, Inc., located at the
          address listed below. All notices of copyright infringement claims
          should be sent to the copyright agent designated in our Copyright
          Infringement Policy, described above. All other feedback, comments,
          requests for technical support, and other communications relating to
          the Services should be directed to us using the below contact
          information:
        </p>
        <p className="mb-4">Modern Realtor, Inc. Denver, CO</p>
        <p className="text-sm text-gray-600">
          These Terms of Use were last modified on December 16, 2025.
        </p>
      </div>
    </div>
  );
}
