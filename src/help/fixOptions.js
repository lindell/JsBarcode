export default fixOptions;

function fixOptions(options){
	["marginTop", "marginBottom", "marginRight", "marginLeft"].forEach(function(side){
		if(options[side] == null){
			options[side] = options.margin;
		}
	});

	return options;
}
