import Container from "../components/layout/Container";

const sections = [
  ["1. Using StudyDesk", "StudyDesk is a study planner for students. You agree to use it only for your own studying and to give correct information when you sign up."],
  ["2. Your account", "You are responsible for keeping your password private. Passwords are stored in hashed form and administrators cannot see them. Tell your school if you think someone else has used your account."],
  ["3. Your data", "We store your name, email, tasks and focus sessions so the app can work. Other students cannot see your tasks. Administrators can see your account details to manage the service."],
  ["4. Acceptable use", "Do not try to access other accounts, break the site, or upload harmful content. Accounts that do this may be disabled or deleted by an administrator."],
  ["5. Notes and announcements", "Notes and announcements are published by administrators for learning purposes. They may change or be removed at any time."],
  ["6. Limits of this service", "StudyDesk is a student project. It has no email verification or password reset yet, and you may be logged out when the server restarts. The service is provided as is, without guarantees."],
  ["7. Changes", "These terms may be updated. Continuing to use StudyDesk means you accept the updated terms."],
];

export default function Terms() {
  return (
    <Container className="py-10 sm:py-14">
      <article className="mx-auto max-w-[72ch]">
        <h1 className="text-4xl font-extrabold text-slate-900">Terms and Conditions</h1>
        <p className="mt-2 text-slate-500">Last updated: December 2026.This is a college project, so these terms are a sample and not legal advice.</p>
        {sections.map(([title, text]) => (
          <section key={title} className="mt-8">
            <h2 className="text-xl font-bold text-slate-900">{title}</h2>
          <p className="mt-2 leading-relaxed text-slate-700">{text}</p>
          </section>
        ))}
      </article>
    </Container>
  );
}
