import { SOCIAL_LINKS } from '@/lib/links';

function externalProps(url: string) {
  return url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {};
}

export default function SocialLinks() {
  return (
    <ul>
      {SOCIAL_LINKS.map(({ name, url }) => (
        <li key={name}>
          <a href={url} {...externalProps(url)} className="inline-block py-1.5 hover:text-green">
            {name}
          </a>
        </li>
      ))}
    </ul>
  );
}
