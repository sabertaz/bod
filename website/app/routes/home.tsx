import type { Route } from './+types/home'
import { HomeLayout } from 'fumadocs-ui/layouts/home'
import { Link } from 'react-router'
import { baseOptions } from '@/lib/layout.shared'
import { appName, withBasePath } from '@/lib/shared'
import styles from './home.module.css'

const currentYear = new Date().getFullYear()

export function meta(): Route.MetaDescriptors {
  return [
    { title: `${appName} - Boilerplate CLI App` },
    { name: 'description', content: 'Boilerplate CLI App' },
  ]
}

export default function Home() {
  return (
    <HomeLayout {...baseOptions()}>
      <div className={styles.banner}>
        <div className={styles.container}>
          <img
            src={withBasePath('/img/logo.svg')}
            alt=""
            className={styles.logo}
          />
          <h1 className={styles.title}>{appName}</h1>
          <p className={styles.subtitle}>Boilerplate CLI App</p>
          <div className={styles.buttons}>
            <Link className={styles.button} to="/docs/intro">
              Getting Started - 5min ⏱️
            </Link>
          </div>
        </div>
      </div>
      <footer className={styles.footer}>
        <span>{`Copyright © ${currentYear} Sabertaz.`}</span>
        <nav className={styles['footer-links']}>
          <a
            href="https://github.com/sabertaz/bod"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://x.com/sabertaz"
            target="_blank"
            rel="noreferrer"
          >
            X
          </a>
          <a href="mailto:sabertazimi@gmail.com">Email</a>
        </nav>
      </footer>
    </HomeLayout>
  )
}
