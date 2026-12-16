var assert = require('assert');
var JsBarcode = require('../../bin/JsBarcode.js');
var xmldom  = require('xmldom');
var DOMImplementation = xmldom.DOMImplementation;
var XMLSerializer = xmldom.XMLSerializer;
var xmlSerializer = new XMLSerializer();
var document = new DOMImplementation().createDocument('http://www.w3.org/1999/xhtml', 'html', null);

describe('SVG', function() {
  it('should keep zero side margins while defaulting the other sides', function () {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    var reference = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    JsBarcode(reference, 'test', {xmlDocument: document, margin: 0});
    JsBarcode(svg, 'test', {
      xmlDocument: document, margin: 10, marginLeft: 0, marginBottom: 0
    });

    assert.equal(parseInt(svg.getAttribute('width'), 10),
      parseInt(reference.getAttribute('width'), 10) + 10);
    assert.equal(parseInt(svg.getAttribute('height'), 10),
      parseInt(reference.getAttribute('height'), 10) + 10);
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
