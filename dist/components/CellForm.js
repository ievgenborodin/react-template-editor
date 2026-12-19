import { useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import { Form, Spacer, FormButton, ErrorText } from './Styled';
import { capitalize } from '../helpers';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
function initialData(fieldList, source) {
  return fieldList.reduce((data, item) => {
    data[item.name] = source && item.name in source ? source[item.name] : item.default;
    return data;
  }, {});
}
export default function CellForm({
  fields,
  data: source,
  activeTab,
  cell,
  theme,
  onSubmit
}) {
  const [data, setData] = useState(() => initialData(fields, source));
  const [errors, setErrors] = useState(null);
  const isNew = !source || !Object.keys(source).length;
  const errorKeys = errors ? Object.keys(errors) : [];
  function handleChange(key, value) {
    setData(current => current[key] === value ? current : {
      ...current,
      [key]: value
    });
  }
  function handleSubmit(event) {
    event.preventDefault();
    const keys = event.currentTarget.dataset.keys.split(',');
    if (validate(keys, data)) return;
    onSubmit({
      id: cell.id,
      type: activeTab,
      params: data
    });
  }
  function handleDelete(event) {
    event.preventDefault();
    onSubmit({
      id: cell.id
    });
  }
  function validate(keys, values) {
    const errorsRaw = {};
    if (!values.width) errorsRaw.width = 'Please enter cell\'s width';else if (!(values.width > 0)) errorsRaw.width = 'Width has to be a positive number';
    if (!values.ratio) errorsRaw.ratio = 'Please enter cell\'s ratio';else if (!/^\d+:\d+$/i.test(values.ratio)) errorsRaw.ratio = 'Invalid ratio [D:D]';
    if (!values.align) errorsRaw.align = 'Please enter cell\'s alignment';
    if (!values.shape) errorsRaw.shape = 'Please specify element shape';
    if (!values.lines) errorsRaw.lines = 'Please enter number of lines';else if (!(values.lines > 0)) errorsRaw.lines = 'Line number has to be a positive number';
    if (!values.columns) errorsRaw.columns = 'Please enter number of columns';else if (!(values.columns > 0)) errorsRaw.columns = 'Column number has to be a positive number';
    if (!values.type) errorsRaw.type = 'Please specify text type';
    const nextErrors = Object.keys(errorsRaw).filter(key => keys.includes(key)).reduce((obj, key) => ({
      ...obj,
      [key]: errorsRaw[key]
    }), {});
    const firstKey = Object.keys(nextErrors)[0];
    const visible = firstKey ? {
      [firstKey]: nextErrors[firstKey]
    } : null;
    setErrors(visible);
    return Boolean(visible);
  }
  return /*#__PURE__*/_jsxs(Form, {
    onSubmit: handleSubmit,
    "data-keys": fields.map(item => item.name).join(','),
    children: [fields.map(item => {
      const key = `${activeTab}-${item.name}`;
      if (item.type == 'checkbox') {
        return /*#__PURE__*/_jsx(FormControlLabel, {
          control: /*#__PURE__*/_jsx(Checkbox, {
            checked: Boolean(data[item.name]),
            onChange: event => handleChange(item.name, event.target.checked)
          }),
          label: item.label
        }, key);
      }
      if (item.type == 'select') {
        return /*#__PURE__*/_jsxs(FormControl, {
          fullWidth: true,
          error: errorKeys.includes(item.name),
          children: [/*#__PURE__*/_jsx(InputLabel, {
            id: `${key}-label`,
            children: item.label
          }), /*#__PURE__*/_jsx(Select, {
            labelId: `${key}-label`,
            label: item.label,
            value: data[item.name] ?? '',
            onChange: event => handleChange(item.name, event.target.value),
            children: item.options.map(option => /*#__PURE__*/_jsx(MenuItem, {
              value: option,
              children: capitalize(option)
            }, option))
          })]
        }, key);
      }
      return /*#__PURE__*/_jsx(TextField, {
        fullWidth: true,
        label: item.label,
        value: data[item.name] ?? '',
        type: item.type,
        onChange: event => handleChange(item.name, event.target.value),
        error: errorKeys.includes(item.name)
      }, key);
    }), /*#__PURE__*/_jsx(Spacer, {}), errors ? /*#__PURE__*/_jsxs(ErrorText, {
      children: [Object.values(errors)[0], /*#__PURE__*/_jsx(Spacer, {})]
    }) : null, /*#__PURE__*/_jsx(Spacer, {
      size: "15px"
    }), /*#__PURE__*/_jsx(FormButton, {
      theme: theme,
      capitalize: true,
      full: true,
      type: "submit",
      children: "Save"
    }), isNew ? null : /*#__PURE__*/_jsx(FormButton, {
      theme: theme,
      full: true,
      type: "button",
      onClick: handleDelete,
      background: "none",
      children: "Delete"
    })]
  });
}