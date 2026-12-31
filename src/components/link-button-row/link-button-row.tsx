import { LinkButton } from "../link-button";
import { IoLogoGithub, IoLogoLinkedin } from "react-icons/io5";
import "./link-button-row.css";

export function LinkButtonRow() {
  return (
    <div className="link-button-row" role="list" aria-label="Social links">
      <LinkButton
        href="https://www.linkedin.com/in/maxtorres2"
        target="_blank"
        ariaLabel="LinkedIn"
      >
        <IoLogoLinkedin aria-hidden="true" />
      </LinkButton>
      <LinkButton
        href="https://github.com/maxtorres2"
        target="_blank"
        ariaLabel="GitHub"
      >
        <IoLogoGithub aria-hidden="true" />
      </LinkButton>
    </div>
  );
}
