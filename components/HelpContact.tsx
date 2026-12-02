import Link from "next/link";
import LiveLink from "@/components/LiveLink";
import PhoneLink from "@/components/PhoneLink";
import { SUPPORT_EMAIL } from "@/lib/contact";
import { SUPPORT_PROMISES } from "@/lib/support";

/** Contact options for /help. Rendered at the top and the bottom of the page. */
export default function HelpContact({ placement, heading }: { placement: string; heading: string }) {
  return (
    <div className="route-card help-contact">
      <h2>{heading}</h2>
      <ul className="help-contact-list">
        <li>
          <PhoneLink placement={placement} /> <span>{SUPPORT_PROMISES.realPerson}.</span>
        </li>
        <li>
          <a href={SUPPORT_EMAIL.href}>{SUPPORT_EMAIL.address}</a>
        </li>
        <li>
          <Link href="/contact">Send us a message</Link>
        </li>
        <li>
          Accessibility help:{" "}
          <LiveLink href="/accessibility">how to get help using this site</LiveLink>
        </li>
      </ul>
      <p>{SUPPORT_PROMISES.replyTime}.</p>
    </div>
  );
}
