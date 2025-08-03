import React from "react";

class Api extends React.Component {

    static baseUrl = 'http://localhost/homeplannerapi/public/api';
  static fileUrl = 'http://localhost/homeplannerapi/public'

  // static baseUrl = 'https://justconcepts.in/app/homeplannerapi/public/api';
  // static  fileUrl = `https://justconcepts.in/app/homeplannerapi/storage/app/public/`

  static loginUrl = `${this.baseUrl}/login`;
  static register = `${this.baseUrl}/register`;

  static profile = `${this.baseUrl}/contractor_profiles`;
  static payments = `${this.baseUrl}/payments`;
  static projects = `${this.baseUrl}/projects`;
  static updateProfile = `${this.baseUrl}/update_profile`;

  
}
export default Api;
