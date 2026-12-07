import React from "react";
import { action } from "storybook/actions";
import { mockStyles } from "../../mocks";
import props from "../../utils/defaultProps";
import { SelectionWrapper } from "../SelectionWrapper/styled";
import { SelectionList } from "../ItemList/styled";
import { Search } from "../Search/styled";
import { Selection } from "../Item/styled";

let selectionList = (
  <SelectionList
    itemList={props.selection}
    onClick={action("onRemove")}
    removable={!props.disabled && props.removable}
    Item={Selection}
    {...mockStyles}
  />
);
let search = (
  <Search
    hide={false}
    placeholder={props.placeholder}
    searchText={""}
    onKeyDown={action("onKeyDown")}
    onChange={action("onChange")}
    {...mockStyles}
  />
);

export default {
  title: "(Internal) SelectionWrapper",
};

export const Closed = {
  render: () => (
    <SelectionWrapper
      onFocus={action("onFocus")}
      onBlur={action("onBlur")}
      {...mockStyles}
      areOptionsOpen={false}
      SelectionList={selectionList}
      Search={search}
    />
  ),
};

export const Open = {
  render: () => (
    <SelectionWrapper
      onFocus={action("onFocus")}
      onBlur={action("onBlur")}
      {...mockStyles}
      areOptionsOpen={true}
      SelectionList={selectionList}
      Search={search}
    />
  ),
};

let styles = {
  ...mockStyles,
  styles_disabled: true,
};

export const Disabled = {
  render: () => (
    <SelectionWrapper
      onFocus={action("onFocus")}
      onBlur={action("onBlur")}
      {...styles}
      areOptionsOpen={false}
      SelectionList={
        <SelectionList
          itemList={props.selection}
          onClick={action("onRemove")}
          removable={!props.disabled && props.removable}
          Item={Selection}
          {...styles}
        />
      }
      Search={
        <Search
          placeholder={props.placeholder}
          searchText={""}
          onKeyDown={action("onKeyDown")}
          onChange={action("onChange")}
          {...styles}
        />
      }
    />
  ),
};
