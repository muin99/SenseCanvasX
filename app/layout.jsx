import './styles.css';

export const metadata = {
  title: 'SenseCanvas X | Education Without Barriers',
  description: 'A STEM workspace designed for learners with disabilities to find, study, and verify resources independently. Supports SDG Target 4.5.',
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
