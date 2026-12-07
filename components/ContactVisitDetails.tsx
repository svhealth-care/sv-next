import { MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

const offices = [
  {
    label: "Corporate Office",
    address: SITE_CONFIG.address.full,
    mapsUrl: SITE_CONFIG.address.mapsUrl,
  },
];

export function ContactVisitDetails() {
  return (
    <>
      {offices.map((office) => (
        <a
          key={office.label}
          href={office.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <MapPin />
          <span>
            <small>{office.label}</small>
            {"company" in office && office.company ? (
              <strong className="contact-office-company">{office.company}</strong>
            ) : null}
            {office.address}
          </span>
        </a>
      ))}
    </>
  );
}
