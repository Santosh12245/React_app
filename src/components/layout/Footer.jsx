import StatusFooter from "../dashboard/StatusFooter";

const Footer = () => {
  return (
    <div className="bg-gray-800 text-white text-center p-2">
        <StatusFooter/>
      © {new Date().getFullYear()}
    </div>
  );
};

export default Footer;