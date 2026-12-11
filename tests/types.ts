import { GridLayout as NativeGrid, Label as NativeLabel } from '@nativescript/core';
import {
  registerElement, registerDOMElement, makeGridLayout, makeTemplateReceiver,
  makeTweakable, document, createDocument, scope, domImpl, globalRegister,
  aliasTagName, registerAllElements, GridLayout, Prop, KeyProp, ArrayProp, ItemTemplate,
} from 'dominative';

class CustomGrid extends NativeGrid { custom = 1; }
const made = makeGridLayout(CustomGrid, { name: 'CustomGrid', childrenPolicy: 'layout' });
const master = makeGridLayout.master(CustomGrid, { force: true });
const defaultGrid: NativeGrid = new (makeGridLayout())();
const registered = registerElement('CustomGrid', made);
registered.mapEvent('click', 'tap');
const instance = new registered();
instance.custom.toFixed();
instance.setAttribute('rows', '*');
const custom: CustomGrid = new master();
makeTweakable(CustomGrid).defineEventOption('tap', { bubbles: true });
registerDOMElement('Thing', class Thing {});
makeTemplateReceiver();
const exported: NativeGrid = new GridLayout();
const frame: NativeGrid | null = null;
const page = document.body;
page.appendChild(document.createElement('GridLayout'));
document.createElement('GridLayout').rows = '*';
createDocument('http://example.com', 'Frame').body;
scope.Node; domImpl.isNode(page); globalRegister();
aliasTagName(name => name.toLowerCase()); registerAllElements();
new Prop('key', 'array'); new KeyProp(); new ArrayProp('items');
const template = new ItemTemplate();
template.defaultWrapper = () => page;
template.patch({ view: page, index: 0, item: {}, data: {} });
// @ts-expect-error makers accept constructors, not instances
makeGridLayout(new NativeGrid());
// @ts-expect-error NativeScript view constructor required
registerElement('Label', NativeLabel.prototype);
// @ts-expect-error no such runtime root export
import { NSComponentsWithTypeOfMap } from 'dominative';
void [defaultGrid, custom, exported, frame, instance];
