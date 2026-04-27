# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## How to run

- npm run dev

## About the project

This project is a simple forms with validations. It uses React, React Hook Form, Zod, and React Router.

The project is divided into three pages:

1. FirstForm - the first page of the form, where the user enters their personal information.
2. SecondForm - the second page of the form, where the user selects the workplace and the address.
3. ThirdForm - the third page of the form, where the user enters the amount and the duration of the stay.

The form data is stored in the useFormStore hook, which is a custom hook that manages the form data. The data is stored in the formState object, which is a part of the useForm hook.

The form data is validated using Zod, which is a library for defining and validating data structures. The validation rules are defined in the Schema.ts file.

In the project uses other libraries and utilities, like classnames for styling, axios for making API requests, and react-modal for displaying a modal.
# Forms-task
