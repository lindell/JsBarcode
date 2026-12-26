var assert = require('assert');
var JsBarcode = require('../../bin/JsBarcode.js');
var xmldom  = require('xmldom');
var DOMImplementation = xmldom.DOMImplementation;
var XMLSerializer = xmldom.XMLSerializer;
var xmlSerializer = new XMLSerializer();
var document = new DOMImplementation().createDocument('http://www.w3.org/1999/xhtml', 'html', null);

describe('SVG', function() {
  it('should work with external SVG implementation', function () {
    var svgNode = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

    JsBarcode(svgNode, 'test', {
      xmlDocument: document
    });

    var xml = xmlSerializer.serializeToString(svgNode);
    assert(xml.length > 200);
  });

  [
    ['codabar', 'A01234567890A'],
    ['PHARMACODE', '1234'],
    ['CODE93FullASCII', 'ABab12']
  ].forEach(function ([format, value]) {
    it('should render ' + format + ' from SVG attributes like the direct API', function () {
      var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('jsbarcode-format', format);
      svg.setAttribute('jsbarcode-value', value);
      var expected = svg.cloneNode(false);

      JsBarcode(expected, value, {format: format, xmlDocument: document});
      JsBarcode(svg).options({xmlDocument: document}).init();

      assert.strictEqual(xmlSerializer.serializeToString(svg), xmlSerializer.serializeToString(expected));
    });
  });
});
