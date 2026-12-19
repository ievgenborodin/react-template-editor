import { useState } from 'react';
import CellForm from './CellForm';
import { TabsWrap, Tab, CloseModal } from './Styled';
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const fields = {
  image: [{
    type: 'text',
    label: 'Label',
    name: 'label',
    default: 'IMG'
  }, {
    type: 'text',
    label: 'Width (%)',
    name: 'width',
    default: '100'
  }, {
    type: 'text',
    label: 'Padding (css)',
    name: 'padding',
    default: '0'
  }, {
    type: 'text',
    label: 'Ratio (w:h)',
    name: 'ratio',
    default: '3:2'
  }, {
    type: 'select',
    label: 'Align',
    name: 'align',
    options: ['left', 'center', 'right'],
    default: 'left'
  }, {
    type: 'select',
    label: 'Shape',
    name: 'shape',
    options: ['rect', 'round'],
    default: 'rect'
  }, {
    type: 'checkbox',
    label: 'Background',
    name: 'background',
    default: false
  }],
  text: [{
    type: 'text',
    label: 'Width (%)',
    name: 'width',
    default: '100'
  }, {
    type: 'text',
    label: 'Padding (css)',
    name: 'padding',
    default: '0'
  }, {
    type: 'select',
    label: 'Align',
    name: 'align',
    options: ['left', 'center', 'right'],
    default: 'left'
  }, {
    type: 'text',
    label: 'Lines Number',
    name: 'lines',
    default: '3'
  }, {
    type: 'select',
    label: 'Columns Number',
    name: 'columns',
    options: ['1', '2', '3', '4', '5'],
    default: '1'
  }, {
    type: 'select',
    label: 'Type',
    name: 'type',
    options: ['header', 'paragraph'],
    default: 'header'
  }, {
    type: 'checkbox',
    label: 'Background',
    name: 'background',
    default: false
  }],
  video: [{
    type: 'text',
    label: 'Width (%)',
    name: 'width',
    default: '100'
  }, {
    type: 'text',
    label: 'Padding (css)',
    name: 'padding',
    default: '0'
  }, {
    type: 'text',
    label: 'Ratio (w:h)',
    name: 'ratio',
    default: '3:2'
  }, {
    type: 'select',
    label: 'Align',
    name: 'align',
    options: ['left', 'center', 'right'],
    default: 'left'
  }, {
    type: 'checkbox',
    label: 'Background',
    name: 'background',
    default: false
  }]
};
const tabs = Object.keys(fields);
export default function CellModal({
  cell,
  columnId,
  rowId,
  cellId,
  onSelect,
  closeModal,
  theme
}) {
  const [activeTab, setActiveTab] = useState(cell && cell.type || 'text');
  const data = cell && cell.params || {};
  const tabSize = 100 / tabs.length;
  function handleSelect(next) {
    onSelect(columnId, rowId, cellId, next);
    closeModal();
  }
  return /*#__PURE__*/_jsxs("div", {
    children: [/*#__PURE__*/_jsx(CloseModal, {
      onClick: closeModal,
      name: "close"
    }), /*#__PURE__*/_jsx(TabsWrap, {
      children: tabs.map(name => /*#__PURE__*/_jsx(Tab, {
        active: activeTab == name,
        onClick: () => setActiveTab(name),
        width: tabSize,
        children: name
      }, name))
    }), /*#__PURE__*/_jsx(CellForm, {
      theme: theme,
      activeTab: activeTab,
      data: data,
      cell: cell,
      fields: fields[activeTab],
      onSubmit: handleSelect
    }, activeTab)]
  });
}