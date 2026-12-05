import './styles.css';

export const metadata = {
  title: 'SenseCanvas X | Education Without Barriers',
  description: 'An accessible learning workspace for exploring STEM across formats.',
};

export default function Layout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
