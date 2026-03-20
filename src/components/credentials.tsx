import { component$ } from '@builder.io/qwik';

export const CredentialsSection = component$(() => {
  return (
    <section>
      <h2>Credentials</h2>
      <ul>
        <li><strong>Microsoft Certified Azure Fundamentals (AZ-900)</strong> - 2024</li>
        <li><strong>National Society of Leadership and Success (Alpha Sigma Pi)</strong> - Member, 2023</li>
        <li><strong>Scouting America</strong> - Eagle Scout, 2017</li>
      </ul>
    </section>
  );
});
