import type * as NS from '@nativescript/core';

/** A constructor accepted by the runtime's class makers. */
export type Constructor<T = object> = new (...args: any[]) => T;
export interface MakerOptions {
  name?: string;
  force?: boolean;
  childrenPolicy?: 'layout' | 'content' | 'builder' | 'none' | {
    insertion?: (child: any, ref: any) => void;
    removal?: (child: any) => void;
  };
}
export interface EventOption { bubbles?: boolean; captures?: boolean; cancelable?: boolean; }
export interface TweakableStatics {
  initTweaks(self: any): void;
  getEventMap(fromEvent: string): string;
  getEventOption(type: string): EventOption | undefined;
  mapEvent(fromEvent: string, toEvent: string): void;
  mapProp(fromProp: string, toProp: string): void;
  defineEventOption(type: string, option: EventOption): void;
}
/** The undom methods installed when a class is registered as an element. */
export interface DOMNode {
  readonly nodeType: number;
  readonly nodeName: string;
  readonly parentNode: DOMNode | null;
  readonly childNodes: DOMNode[];
  readonly firstChild: DOMNode | null;
  readonly lastChild: DOMNode | null;
  readonly nextSibling: DOMNode | null;
  textContent: string;
  appendChild<T extends DOMNode>(child: T): T;
  insertBefore<T extends DOMNode>(child: T, ref: DOMNode | null): T;
  removeChild<T extends DOMNode>(child: T): T;
  cloneNode(deep?: boolean): DOMNode;
  remove(): void;
  addEventListener(type: string, listener: any, options?: any): void;
  removeEventListener(type: string, listener: any, options?: any): void;
  dispatchEvent(event: any): boolean;
}
export interface DOMElement extends DOMNode {
  readonly tagName: string;
  readonly localName: string;
  setAttribute(name: string, value: any): void;
  getAttribute(name: string): any;
  removeAttribute(name: string): void;
  setAttributeNS(namespace: string | null, name: string, value: any): void;
  getAttributeNS(namespace: string | null, name: string): any;
  removeAttributeNS(namespace: string | null, name: string): void;
}
export type RegisteredElement<C extends Constructor> = C & TweakableStatics & (new (...args: any[]) => InstanceType<C> & DOMElement);
/** Makers wrap native constructors; they do not by themselves register undom elements. */
export interface Maker<B extends Constructor> {
  (): B;
  <C extends B>(base: C, options?: MakerOptions): C;
  (base: undefined, options?: MakerOptions): B;
  master(): B;
  master<C extends B>(base: C, options?: MakerOptions): C;
  master(base: undefined, options?: MakerOptions): B;
}
export interface TweakableMaker {
  (): typeof Object & TweakableStatics;
  <C extends Constructor>(base: C, options?: MakerOptions): C & TweakableStatics;
  master(): typeof Object & TweakableStatics;
  master<C extends Constructor>(base: C, options?: MakerOptions): C & TweakableStatics;
}
export const makeTweakable: TweakableMaker;
export const makeView: Maker<typeof NS.ViewBase>;
export const makeLayout: Maker<typeof NS.LayoutBase>;
export const makeText: Maker<typeof NS.TextBase>;
export const makeEditableText: Maker<typeof NS.EditableTextBase>;
export const makeTemplateReceiver: Maker<typeof NS.ViewBase>;

export const makeAbsoluteLayout: Maker<typeof NS.AbsoluteLayout>;
export const makeActionBar: Maker<typeof NS.ActionBar>;
export const makeActionItem: Maker<typeof NS.ActionItem>;
export const makeActivityIndicator: Maker<typeof NS.ActivityIndicator>;
export const makeButton: Maker<typeof NS.Button>;
export const makeContentView: Maker<typeof NS.ContentView>;
export const makeDatePicker: Maker<typeof NS.DatePicker>;
export const makeDockLayout: Maker<typeof NS.DockLayout>;
export const makeFlexboxLayout: Maker<typeof NS.FlexboxLayout>;
export const makeFormattedString: Maker<typeof NS.FormattedString>;
export const makeFrame: Maker<typeof NS.Frame>;
export const makeGridLayout: Maker<typeof NS.GridLayout>;
export const makeHtmlView: Maker<typeof NS.HtmlView>;
export const makeImage: Maker<typeof NS.Image>;
export const makeLabel: Maker<typeof NS.Label>;
export const makeListPicker: Maker<typeof NS.ListPicker>;
export const makeListView: Maker<typeof NS.ListView>;
export const makeNavigationButton: Maker<typeof NS.NavigationButton>;
export const makePage: Maker<typeof NS.Page>;
export const makePlaceholder: Maker<typeof NS.Placeholder>;
export const makeProgress: Maker<typeof NS.Progress>;
export const makeProxyViewContainer: Maker<typeof NS.ProxyViewContainer>;
export const makeRootLayout: Maker<typeof NS.RootLayout>;
export const makeScrollView: Maker<typeof NS.ScrollView>;
export const makeSearchBar: Maker<typeof NS.SearchBar>;
export const makeSegmentedBar: Maker<typeof NS.SegmentedBar>;
export const makeSegmentedBarItem: Maker<typeof NS.SegmentedBarItem>;
export const makeSlider: Maker<typeof NS.Slider>;
export const makeSpan: Maker<typeof NS.Span>;
export const makeStackLayout: Maker<typeof NS.StackLayout>;
export const makeSwitch: Maker<typeof NS.Switch>;
export const makeTabView: Maker<typeof NS.TabView>;
export const makeTabViewItem: Maker<typeof NS.TabViewItem>;
export const makeTextField: Maker<typeof NS.TextField>;
export const makeTextView: Maker<typeof NS.TextView>;
export const makeTimePicker: Maker<typeof NS.TimePicker>;
export const makeWebView: Maker<typeof NS.WebView>;
export const makeWrapLayout: Maker<typeof NS.WrapLayout>;

// These are maker-produced native classes, not the registered scope classes.
export const AbsoluteLayout: typeof NS.AbsoluteLayout;
export const ActionBar: typeof NS.ActionBar;
export const ActionItem: typeof NS.ActionItem;
export const ActivityIndicator: typeof NS.ActivityIndicator;
export const Button: typeof NS.Button;
export const ContentView: typeof NS.ContentView;
export const DatePicker: typeof NS.DatePicker;
export const DockLayout: typeof NS.DockLayout;
export const FlexboxLayout: typeof NS.FlexboxLayout;
export const FormattedString: typeof NS.FormattedString;
export const Frame: typeof NS.Frame;
export const GridLayout: typeof NS.GridLayout;
export const HtmlView: typeof NS.HtmlView;
export const Image: typeof NS.Image;
export const Label: typeof NS.Label;
export const ListPicker: typeof NS.ListPicker;
export const ListView: typeof NS.ListView;
export const NavigationButton: typeof NS.NavigationButton;
export const Page: typeof NS.Page;
export const Placeholder: typeof NS.Placeholder;
export const Progress: typeof NS.Progress;
export const ProxyViewContainer: typeof NS.ProxyViewContainer;
export const RootLayout: typeof NS.RootLayout;
export const ScrollView: typeof NS.ScrollView;
export const SearchBar: typeof NS.SearchBar;
export const SegmentedBar: typeof NS.SegmentedBar;
export const SegmentedBarItem: typeof NS.SegmentedBarItem;
export const Slider: typeof NS.Slider;
export const Span: typeof NS.Span;
export const StackLayout: typeof NS.StackLayout;
export const Switch: typeof NS.Switch;
export const TabView: typeof NS.TabView;
export const TabViewItem: typeof NS.TabViewItem;
export const TextField: typeof NS.TextField;
export const TextView: typeof NS.TextView;
export const TimePicker: typeof NS.TimePicker;
export const WebView: typeof NS.WebView;
export const WrapLayout: typeof NS.WrapLayout;

export class Prop {
  constructor(key?: string, type?: string);
  key: string;
  class: string;
  type: string;
  value: any;
  readonly parent: any;
}
export class KeyProp extends Prop { constructor(key?: string); }
export class ArrayProp extends Prop { constructor(key?: string); }
export class ItemTemplate {
  constructor(key?: string);
  key: string;
  class: string;
  set type(value: string);
  set value(value: any);
  readonly parent: any;
  content: any;
  defaultWrapper: string | (() => any);
  patch(data: { view: any; index: number; item: any; data: any }): any;
  createView(): any;
}

/** Extend this map for application-specific registered element names. */
export interface NSCustomComponentsMap {}
export interface ElementMap extends NSCustomComponentsMap {
  AbsoluteLayout: NS.AbsoluteLayout & DOMElement;
  ActionBar: NS.ActionBar & DOMElement;
  ActionItem: NS.ActionItem & DOMElement;
  ActivityIndicator: NS.ActivityIndicator & DOMElement;
  Button: NS.Button & DOMElement;
  ContentView: NS.ContentView & DOMElement;
  DatePicker: NS.DatePicker & DOMElement;
  DockLayout: NS.DockLayout & DOMElement;
  FlexboxLayout: NS.FlexboxLayout & DOMElement;
  FormattedString: NS.FormattedString & DOMElement;
  Frame: NS.Frame & DOMElement;
  GridLayout: NS.GridLayout & DOMElement;
  HtmlView: NS.HtmlView & DOMElement;
  Image: NS.Image & DOMElement;
  Label: NS.Label & DOMElement;
  ListPicker: NS.ListPicker & DOMElement;
  ListView: NS.ListView & DOMElement;
  NavigationButton: NS.NavigationButton & DOMElement;
  Page: NS.Page & DOMElement;
  Placeholder: NS.Placeholder & DOMElement;
  Progress: NS.Progress & DOMElement;
  ProxyViewContainer: NS.ProxyViewContainer & DOMElement;
  RootLayout: NS.RootLayout & DOMElement;
  ScrollView: NS.ScrollView & DOMElement;
  SearchBar: NS.SearchBar & DOMElement;
  SegmentedBar: NS.SegmentedBar & DOMElement;
  SegmentedBarItem: NS.SegmentedBarItem & DOMElement;
  Slider: NS.Slider & DOMElement;
  Span: NS.Span & DOMElement;
  StackLayout: NS.StackLayout & DOMElement;
  Switch: NS.Switch & DOMElement;
  TabView: NS.TabView & DOMElement;
  TabViewItem: NS.TabViewItem & DOMElement;
  TextField: NS.TextField & DOMElement;
  TextView: NS.TextView & DOMElement;
  TimePicker: NS.TimePicker & DOMElement;
  WebView: NS.WebView & DOMElement;
  WrapLayout: NS.WrapLayout & DOMElement;
  Prop: Prop & DOMElement;
  KeyProp: KeyProp & DOMElement;
  ArrayProp: ArrayProp & DOMElement;
  ItemTemplate: ItemTemplate & DOMElement;
}
export type Document = NS.ContentView & DOMNode & {
  readonly documentElement: NS.Frame & DOMElement;
  body: NS.Page & DOMElement;
  readonly defaultView: Scope;
  createElement<K extends keyof ElementMap>(name: K, ...args: any[]): ElementMap[K];
  createElement(name: string, ...args: any[]): DOMElement;
  createElementNS(namespace: string | null, name: string, ...args: any[]): DOMElement;
  createTextNode(text: string): DOMNode;
  createComment(data: string): DOMNode;
  createDocumentFragment(): DOMNode;
  createEvent(type: string, options?: EventOption): any;
};
export interface Scope {
  [name: string]: any;
  Node: Constructor<DOMNode>;
  Document: Constructor<Document>;
}
export const document: Document;
export const scope: Scope;
export const domImpl: { Node: Scope['Node']; document: Document; isNode(value: any): boolean };
export function createDocument(namespaceURI: string | null, qualifiedName: string, ...args: any[]): Document;
export function registerElement<C extends Constructor<NS.ViewBase>>(name: string, element: C): RegisteredElement<C>;
export function registerDOMElement<C extends Constructor>(name: string, element?: C, isSVG?: boolean, isHTML?: boolean): C & (new (...args: any[]) => InstanceType<C> & DOMElement);
export function aliasTagName(nameHandler: (tag: string) => string): void;
export function registerAllElements(): void;
export function globalRegister(global?: object): void;
