import React from 'react'

export default function Footer() {
  return (
    <div>
      <footer className="bg-neutral-primary-soft rounded-base shadow-xs border border-default m-3 sm:m-4">
  <div className="w-full mx-auto max-w-screen-xl p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
    <span className="text-sm text-body text-center md:text-left">
      © 2023{" "}
      <a href="https://flowbite.com/" className="hover:underline">
        Flowbite™
      </a>
      . All Rights Reserved.
    </span>
    <ul className="flex flex-wrap items-center justify-center md:justify-end gap-y-2 text-sm font-medium text-body">
      <li>
        <a href="#" className="hover:underline me-4 md:me-6">
          About
        </a>
      </li>
      <li>
        <a href="#" className="hover:underline me-4 md:me-6">
          Privacy Policy
        </a>
      </li>
      <li>
        <a href="#" className="hover:underline me-4 md:me-6">
          Licensing
        </a>
      </li>
      <li>
        <a href="#" className="hover:underline">
          Contact
        </a>
      </li>
    </ul>
  </div>
</footer>

    </div>
  )
}
