var assert = require('assert');
var JsBarcode = require('../../bin/JsBarcode.js');
var DOMImplementation = require('xmldom').DOMImplementation;

describe('SVG without canvas support', function () {
  it('should keep the label when the global document is an XML document', function () {
    var previous = global.document;
    var xml = new DOMImplementation().createDocument('http://www.w3.org/2000/svg', 'svg', null);
    var svg = xml.documentElement;
    try {
      global.document = xml;
      JsBarcode(svg, 'test', {xmlDocument: xml});
      assert.strictEqual(svg.getElementsByTagName('text')[0].textContent, 'test');
    } finally {
      if (previous === undefined) {
        delete global.document;
      } else {
        global.document = previous;
      }
    }
  });
});
