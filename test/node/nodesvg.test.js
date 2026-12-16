var assert = require('assert');
var JsBarcode = require('../../bin/JsBarcode.js');
var xmldom  = require('xmldom');
var DOMImplementation = xmldom.DOMImplementation;
var XMLSerializer = xmldom.XMLSerializer;
var xmlSerializer = new XMLSerializer();
var document = new DOMImplementation().createDocument('http://www.w3.org/1999/xhtml', 'html', null);

describe('SVG', function() {
  it('should draw the bars inside the SVG when the top value is hidden', function () {
    var svgNode = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

    JsBarcode(svgNode, 'Hello', {
      xmlDocument: document, displayValue: false, textPosition: 'top',
      height: 16, fontSize: 20, textMargin: 4, margin: 4
    });

    var firstBar = svgNode.getElementsByTagName('g')[0].getElementsByTagName('rect')[0];
    assert.strictEqual(svgNode.getAttribute('height'), '24px');
    assert.strictEqual(firstBar.getAttribute('y'), '0');
    assert.strictEqual(firstBar.getAttribute('height'), '16');
    assert.strictEqual(svgNode.getElementsByTagName('text').length, 0);
  });

  it('should work with external SVG implementation', function () {
    var svgNode = document.createElementNS('http://www.w3.org/2000/svg', 'svg');

    JsBarcode(svgNode, 'test', {
      xmlDocument: document
    });

    var xml = xmlSerializer.serializeToString(svgNode);
    assert(xml.length > 200);
  });
});
