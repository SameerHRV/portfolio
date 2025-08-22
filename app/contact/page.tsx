import { Contact } from "../_sections/contact";

export const metadata = {
  title: "Contact | Portfolio",
  description: "Get in touch to discuss your next project or collaboration opportunity.",
};

export default function ContactPage() {
  return (
    <div className="pt-20">
      <Contact />
    </div>
  );
}
