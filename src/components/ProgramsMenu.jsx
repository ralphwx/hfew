import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router'
import { programs } from '../data/programs.js'
import { useLanguage } from '../i18n.jsx'

// "Programs" links to its own page; the submenu opens on hover or with the arrow button.
export default function ProgramsMenu() {
  const { t } = useLanguage()
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const itemRef = useRef(null)
  const buttonRef = useRef(null)
  const inProgram = programs.some(
    ({ path }) => pathname === path || pathname.startsWith(`${path}/`),
  )

  useEffect(() => {
    if (!open) return
    const onPointerDown = (event) => {
      if (!itemRef.current.contains(event.target)) setOpen(false)
    }
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      if (itemRef.current.contains(document.activeElement)) buttonRef.current.focus()
      setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <li
      ref={itemRef}
      className="has-submenu"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={(event) => {
        // Close when keyboard focus moves on to another part of the page.
        if (event.relatedTarget && !itemRef.current.contains(event.relatedTarget)) {
          setOpen(false)
        }
      }}
    >
      <NavLink
        to="/programs"
        className={({ isActive }) => (isActive || inProgram ? 'active' : undefined)}
        onClick={() => setOpen(false)}
      >
        {t({ en: 'Programs', zh: '项目' })}
      </NavLink>
      <button
        ref={buttonRef}
        type="button"
        className="submenu-toggle"
        aria-expanded={open}
        aria-controls="programs-submenu"
        aria-label={t({ en: 'Show programs', zh: '显示项目列表' })}
        // Hovering has already opened the menu for mouse users, so a click keeps it open.
        onClick={(event) =>
          setOpen(event.nativeEvent.pointerType === 'mouse' || !open)
        }
      />
      <ul id="programs-submenu" className="submenu" hidden={!open}>
        {programs.map(({ id, title, path }) => (
          <li key={id}>
            <NavLink to={path} onClick={() => setOpen(false)}>{t(title)}</NavLink>
          </li>
        ))}
      </ul>
    </li>
  )
}
