import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import type { UserRole } from '@/features/users/types/user.types'
import type { NavItem } from './navigation'
import { SidebarPanel } from './sidebar-panel'

type DesktopSidebarProps = {
  items: NavItem[]
  currentRole: UserRole
}

export function Sidebar({ items, currentRole }: DesktopSidebarProps) {
  return (
    <aside
      className='fixed inset-y-0 left-0 z-30 hidden h-svh w-60 flex-col border-r border-border bg-card shadow-sm md:flex'
      aria-label='Yan navigasyon'
    >
      <SidebarPanel
        items={items}
        currentRole={currentRole}
        className='h-full min-h-0 shadow-none'
      />
    </aside>
  )
}

type MobileNavDrawerProps = {
  open: boolean
  onClose: () => void
  items: NavItem[]
  currentRole: UserRole
}

export function MobileNavDrawer({
  open,
  onClose,
  items,
  currentRole,
}: MobileNavDrawerProps) {
  return (
    <Dialog open={open} onClose={onClose} className='relative z-50 md:hidden'>
      <DialogBackdrop
        transition
        className='fixed inset-0 bg-black/40 duration-300 ease-out data-[closed]:opacity-0'
      />
      <div className='fixed inset-0 flex w-screen justify-start'>
        <DialogPanel
          id='mobile-navigation-dialog'
          transition
          className='flex h-full w-[15rem] max-w-[min(100vw,15rem)] flex-col border-r border-border bg-card shadow-lg duration-300 ease-in-out data-[closed]:-translate-x-full data-[closed]:opacity-0'
        >
          <DialogTitle className='sr-only'>Ana menü</DialogTitle>
          <SidebarPanel
            items={items}
            currentRole={currentRole}
            onNavigate={onClose}
            className='h-full min-h-0 shadow-none'
          />
        </DialogPanel>
      </div>
    </Dialog>
  )
}
