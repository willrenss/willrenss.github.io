import { useI18n } from '../i18n';
import { ButtonLink } from '../components/ui';

export function NotFound() {
  const { t } = useI18n();
  return (
    <main className="not-found" id="main">
      <p className="display-xl text-accent">404</p>
      <h1 className="h2">{t('nf.title')}</h1>
      <p className="body-lg">{t('nf.desc')}</p>
      <ButtonLink to="/" size="large">
        {t('nf.home')}
      </ButtonLink>
    </main>
  );
}
