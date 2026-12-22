import Image from 'next/image';
import { FEATURED_RESULT as r } from '@/lib/featuredResult';
import styles from './FeaturedResult.module.css';

export default function FeaturedResult() {
  return (
    <article className={styles.card}>
      <Image src={r.poster} alt={r.posterAlt} width={900} height={1600} sizes="300px" priority className={styles.poster} />
      <div>
        <span className={styles.tag}>Latest result</span>
        <h2>{r.student}</h2>
        <p className={styles.achievement}>{r.achievement}</p>
        <p className={styles.meta}>
          {r.competition}
          <br />
          {r.studentClass} · {r.school}
        </p>
        <p className={styles.next}>🎉 {r.next}. All the best, {r.firstName}!</p>
      </div>
    </article>
  );
}
