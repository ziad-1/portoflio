import PropTypes from "prop-types";

const ButtonPrimary = ({
  href,
  target = "_self",
  label,
  icon,
  classes = "",
}) => {
  const buttonContent = (
    <>
      {label}
      {icon && (
        <span className="material-symbols-rounded text-[20px]">{icon}</span>
      )}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        className={`btn btn-primary ${classes}`.trim()}
      >
        {buttonContent}
      </a>
    );
  } else {
    return (
      <button className={`btn btn-primary ${classes}`.trim()}>
        {buttonContent}
      </button>
    );
  }
};

ButtonPrimary.propTypes = {
  label: PropTypes.string.isRequired,
  target: PropTypes.string,
  icon: PropTypes.string,
  classes: PropTypes.string,
  href: PropTypes.string,
};

const ButtonOutline = ({
  href,
  target = "_self",
  label,
  icon,
  classes = "",
}) => {
  const buttonContent = (
    <>
      {icon && (
        <span className="material-symbols-rounded text-[20px]">{icon}</span>
      )}
      {label}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={target}
        className={`btn btn-outline ${classes}`.trim()}
      >
        {buttonContent}
      </a>
    );
  } else {
    return (
      <button className={`btn btn-outline ${classes}`.trim()}>
        {buttonContent}
      </button>
    );
  }
};

ButtonOutline.propTypes = {
  label: PropTypes.string.isRequired,
  target: PropTypes.string,
  icon: PropTypes.string,
  classes: PropTypes.string,
  href: PropTypes.string,
};

export { ButtonPrimary, ButtonOutline };
