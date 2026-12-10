export default function ContactMap() {
  return (
    <section className="w-full">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.820318640013!2d85.36232987614154!3d27.722833524807186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1bd3b5f283b7%3A0x7481ec0479ca6f36!2sTharlam%20Manjushree%20school!5e0!3m2!1sen!2snp!4v1794884721016!5m2!1sen!2snp"
        title="Map showing location of Tharlam Manjushree School"
        width="100%"
        className="w-full h-[300px] md:h-[350px] lg:h-[400px] border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />
    </section>
  );
}