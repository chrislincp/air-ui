import ts from 'typescript';
import path from 'node:path';

// Use the actual signatures, including generic components and inherited Air props.
// Keep DOM attributes out of the tables except for controls' common inputs.
const native = new Set(['children', 'className', 'style', 'id']);
const fields = ['value', 'onChange', 'placeholder', 'readOnly', 'disabled', 'name'];
const button = ['onClick', 'disabled', 'type'];
const checks = [
  'checked',
  'defaultChecked',
  'value',
  'name',
  'disabled',
  'readOnly',
  'required',
  'form',
  'ref',
  'aria-label',
];
const nativeByComponent = {
  Button: [...button, 'aria-label'],
  IconButton: button,
  NavItem: button,
  DropdownMenu: button,
  CopyButton: button,
  LinkButton: ['href', 'onClick', 'target', 'rel'],
  Input: [...fields, 'type'],
  Textarea: [...fields, 'rows'],
  AutoComplete: fields,
  SearchInput: fields,
  InputNumber: fields,
  Checkbox: checks,
  Switch: checks,
  Radio: ['checked', 'onChange', 'name', 'disabled', 'value'],
  Slider: ['value', 'onChange', 'min', 'max', 'step', 'disabled'],
  Progress: ['value', 'max'],
  Image: ['src', 'alt', 'onLoad', 'onError', 'width', 'height'],
};
export function readApi() {
  const options = ts.convertCompilerOptionsFromJson(
    ts.readConfigFile('tsconfig.lib.json', ts.sys.readFile).config.compilerOptions,
    process.cwd(),
  ).options;
  const program = ts.createProgram(['src/index.ts'], options);
  const checker = program.getTypeChecker();
  const entry = program.getSourceFile('src/index.ts');
  const api = {};
  const print = (type, at) =>
    checker
      .typeToString(type, at, ts.TypeFormatFlags.NoTruncation)
      .replace(/import\("[^"]+"\)\./g, '');
  for (const exp of checker.getExportsOfModule(checker.getSymbolAtLocation(entry))) {
    const sym = exp.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exp) : exp;
    const node = sym.valueDeclaration;
    const name = exp.getName();
    if (!node) {
      if (
        [
          'IconInfo',
          'SelectOption',
          'CommandItem',
          'ToastInput',
          'TabItem',
          'TimelineItem',
          'DateRange',
          'TableColumn',
          'TableSort',
          'FileRejection',
          'SegmentOption',
          'AccordionItem',
          'MenuItem',
          'ConfirmOptions',
        ].includes(name)
      ) {
        api[name] = { props: rows(checker.getDeclaredTypeOfSymbol(sym), sym.declarations[0]) };
      }
      continue;
    }
    const fn = checker.getTypeOfSymbolAtLocation(sym, node).getCallSignatures()[0];
    if (name === 'iconList') {
      api[name] = { props: [], signature: ': ' + print(checker.getTypeOfSymbolAtLocation(sym, node), node) };
    }
    if (!fn) continue;
    const param = fn.parameters[0];
    const declaration = sym.declarations.find((decl) => decl.body) ?? fn.getDeclaration();
    // useTheme unpacks its optional options object inside the function.
    const binding =
      name === 'useTheme'
        ? declaration.body.statements[0].declarationList?.declarations[0].name
        : declaration.parameters[0]?.name;
    const defaults = {};
    if (binding && ts.isObjectBindingPattern(binding)) {
      for (const part of binding.elements)
        if (part.initializer)
          defaults[(part.propertyName ?? part.name).getText().replaceAll("'", '')] =
            part.initializer.getText();
    }
    const hook = name.startsWith('use');
    api[name] = {
      props:
        param && name !== 'cn'
          ? rows(checker.getTypeOfSymbolAtLocation(param, node), node, defaults, name)
          : [],
      signature:
        hook || name === 'cn' || name === 'isIconName'
          ? checker.signatureToString(fn, node, ts.TypeFormatFlags.NoTruncation)
          : undefined,
    };
  }
  // The first Button overload is a native button. Include the link-specific fields as optional.
  const link = api.LinkButton.props;
  api.Button.props = api.Button.props.filter(({ name }) => name !== 'href');
  api.Button.props.push(...link.filter(({ name }) => ['href', 'target', 'rel'].includes(name)));
  for (const prop of api.Button.props) {
    if (prop.name === 'ref' || prop.name === 'onClick') {
      prop.type += ' | ' + link.find(({ name }) => name === prop.name).type;
    }
    if (prop.name === 'type') prop.initial = "'button'";
  }
  return api;
  function rows(type, at, defaults = {}, component) {
    return checker
      .getPropertiesOfType(type)
      .flatMap((p) => {
        const decl = p.declarations?.[0];
        const name = p.getName();
        if (
          !decl ||
          (!path
            .resolve(decl.getSourceFile().fileName)
            .startsWith(path.resolve('src') + path.sep) &&
            !native.has(name) &&
            !nativeByComponent[component]?.includes(name))
        )
          return [];
        const required = !(p.flags & ts.SymbolFlags.Optional);
        const propType = checker.getTypeOfSymbolAtLocation(p, at);
        const value =
          propType.isUnion() &&
          propType.types.every((t) => t.isStringLiteral() || t.flags & ts.TypeFlags.Undefined)
            ? propType.types
                .filter((t) => required || t.isStringLiteral())
                .map((t) => print(t, at))
                .join(' | ')
            : print(propType, at);
        return [
          {
            name,
            required,
            type: decl.type?.getText() === 'IconName' ? 'IconName' : required ? value : value.replace(/ \| undefined$/, ''),
            initial: defaults[name],
          },
        ];
      })
      .sort(
        (a, b) =>
          Number(b.required) - Number(a.required) ||
          Number(native.has(a.name)) - Number(native.has(b.name)),
      );
  }
}
