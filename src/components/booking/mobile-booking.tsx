import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function MobileBooking() {
  return (
    <aside
      className="mobile-booking-bar"
      aria-label="Quick booking enquiry"
    >
      <div className="mobile-booking-price">
        <small>YOUR STAY FROM</small>

        <strong>
          LKR {siteConfig.dailyRate.toLocaleString("en-LK")}
        </strong>

        <span>Per day</span>
      </div>

      <a href="#booking-enquiry">
        Plan your stay
        <ArrowUpRight size={17} />
      </a>
    </aside>
  );
}
