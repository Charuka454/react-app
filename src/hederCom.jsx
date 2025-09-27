import React from 'react'
import header from headerCom.css
export default function header() {
  return (
    <div><div className="header">
  <a href="#default" className="logo">CompanyLogo</a>
  <div className="header-right">
    <a className="active" href="#home">Home</a>
    <a href="#contact">Contact</a>
    <a href="#about">About</a>
  </div>
</div></div>
  )
}
