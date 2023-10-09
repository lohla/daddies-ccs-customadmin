@extends('layouts.app')

@section('title', __('Test Page'))

@section('content')
<div class="card shadow">
    <div class="card-body">
        <ul class="nav nav-tabs" id="test-page-tabs" role="tablist">
            <li class="nav-item mr-1" role="presentation">
                <button class="nav-link active" id="test-quasi-tab" data-toggle="tab" data-target="#test-quasi" type="button" role="tab" aria-controls="test-quasi" aria-selected="true">Quasi</button>
            </li>
            <li class="nav-item mr-1" role="presentation">
                <button class="nav-link" id="test-top-graphic-tab" data-toggle="tab" data-target="#test-top-graphic" type="button" role="tab" aria-controls="test-top-graphic" aria-selected="false">Top Graphic</button>
            </li>
            <li class="nav-item mr-1" role="presentation">
                <button class="nav-link" id="test-patches-tab" data-toggle="tab" data-target="#test-patches" type="button" role="tab" aria-controls="test-patches" aria-selected="false">Patches</button>
            </li>
            <li class="nav-item" role="presentation">
                <button class="nav-link" id="test-embroidery-tab" data-toggle="tab" data-target="#test-embroidery" type="button" role="tab" aria-controls="test-embroidery" aria-selected="false">Embroidery</button>
            </li>
        </ul>

        <div class="tab-content border" id="test-page-content">
            <!-- Quasi Tool -->
            <div class="tab-pane fade bg-light h-100 p-3 show active" id="test-quasi" role="tabpanel" aria-labelledby="test-quasi-tab">
                <div class="tool-fieldset" data-tool="quasi">
                    <div class="form-row">
                        <div class="form-group col-12 col-md-12">
                            <label class="form-control-label h6 mb-1" for="quasi_json_config">{{ __('Quasi Config') }}</label>
                            <textarea class="form-control tool-config" id="quasi_json_config" rows="5"></textarea>
                        </div>
                        <div class="form-group col-12 col-md-12">
                            <button type="button" class="btn btn-primary btn-config-apply" data-input="quasi_json_config">{{ __('Apply Config') }}</button>
                            <button type="button" class="btn btn-outline-dark btn-config-clear" data-input="quasi_json_config">{{ __('Clear') }}</button>
                        </div>
                    </div>

                    <div class="result-row bg-light mt-3 p-3 invisible">
                        <!-- PDP Emulator (Quasi Tool) will be here -->
                    </div>
                </div>
            </div>

            <!-- Top Graphic -->
            <div class="tab-pane fade bg-light h-100 p-3" id="test-top-graphic" role="tabpanel" aria-labelledby="test-top-graphic-tab">
                <div class="tool-fieldset" data-tool="top_graphic">
                    <div class="form-row">
                        <div class="form-group col-12 col-md-12">
                            <label class="form-control-label h6 mb-1" for="top_graphic_json_config">{{ __('Top Graphic Config') }}</label>
                            <textarea class="form-control tool-config" id="top_graphic_json_config" rows="5"></textarea>
                        </div>
                        <div class="form-group col-12 col-md-12">
                            <button type="button" class="btn btn-primary btn-config-apply" data-input="top_graphic_json_config">{{ __('Apply Config') }}</button>
                            <button type="button" class="btn btn-outline-dark btn-config-clear" data-input="top_graphic_json_config">{{ __('Clear') }}</button>
                        </div>
                    </div>

                    <div class="result-row bg-light mt-3 p-3 invisible">
                        <!-- PDP Emulator (Top Graphic Tool) will be here -->
                    </div>
                </div>
            </div>

            <!-- Patches -->
            <div class="tab-pane fade bg-light h-100 p-3" id="test-patches" role="tabpanel" aria-labelledby="test-patches-tab">
                <div class="tool-fieldset" data-tool="patches">
                    <div class="form-row">
                        <div class="form-group col-12 col-md-12">
                            <label class="form-control-label h6 mb-1" for="patches_json_config">{{ __('Patches Config') }}</label>
                            <textarea class="form-control tool-config" id="patches_json_config" rows="5"></textarea>
                        </div>
                        <div class="form-group col-12 col-md-12">
                            <button type="button" class="btn btn-primary btn-config-apply" data-input="patches_json_config">{{ __('Apply Config') }}</button>
                            <button type="button" class="btn btn-outline-dark btn-config-clear" data-input="patches_json_config">{{ __('Clear') }}</button>
                        </div>
                    </div>

                    <div class="result-row bg-light mt-3 p-3 invisible">
                        <!-- PDP Emulator (Patches Tool) will be here -->
                    </div>
                </div>
            </div>

            <!-- Embroidery -->
            <div class="tab-pane fade bg-light h-100 p-3" id="test-embroidery" role="tabpanel" aria-labelledby="test-embroidery-tab">
                <div class="tool-fieldset" data-tool="embroidery">
                    <div class="form-row">
                        <div class="form-group col-12 col-md-12">
                            <label class="form-control-label h6 mb-1" for="embroidery_json_config">{{ __('Embroidery Config') }}</label>
                            <textarea class="form-control tool-config" id="embroidery_json_config" rows="5"></textarea>
                        </div>
                        <div class="form-group col-12 col-md-12">
                            <button type="button" class="btn btn-primary btn-config-apply" data-input="embroidery_json_config">{{ __('Apply Config') }}</button>
                            <button type="button" class="btn btn-outline-dark btn-config-clear" data-input="embroidery_json_config">{{ __('Clear') }}</button>
                        </div>
                    </div>

                    <div class="result-row bg-light mt-3 p-3 invisible">
                        <!-- PDP Emulator (Embroidery Tool) will be here -->
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

<div class="mt-5 text-right">
    <a href="{{ route('test.storage.clear') }}" id="clear-storage-btn" class="btn btn-outline-danger">{{ __('Clear Test Storage') }}</a>
</div>

<style>
    .action_lbl .col {
        display: flex;
        align-items: flex-start;
        justify-content: flex-start;
        flex-wrap: wrap;
        padding: 0;
    }
    .action_lbl img {
        display: block;
        max-width: 250px;
        max-height: 250px;
        margin: 0 20px 20px 0;
        padding: 5px;
        border: 1px solid #ccc;
    }
    .action_lbl .thumbnail-json {
        display: block;
        max-width: 250px;
        padding: 4px;
        margin-top: -10px;
        border: 1px solid #ccc;
        font-size: 10px;
    }
</style>
@endsection

@once
    @push('js')
        <script src="{{ asset('/js/customization_tool/bundle.js') }}"></script>
        <script src="{{ asset('/js/customization_tool/patches.js') }}"></script>
        <script src="{{ asset('/js/customization_tool/embroidery.js') }}"></script>
        <script src="{{ asset('/js/customization-popup.js') }}"></script>
        <script src="{{ asset('/js/custom-patches-popup.js') }}"></script>
        <script src="{{ asset('/js/custom-embroidery-popup.js') }}"></script>

        <script type="text/javascript">
            (function ($) {

                $(document).ready(function () {
                    window.customTools = {};
                    $.ajaxSetup({
                        headers: {
                            'X-CSRF-TOKEN': "{{ csrf_token() }}"
                        }
                    });

                    const fieldsets = $('div.tool-fieldset');
                    fieldsets.each((i, fieldset) => {
                        initCustomTool(fieldset, $(fieldset).data('tool'));
                    });

                    $('#clear-storage-btn').on('click', (e) => {
                        e.preventDefault();

                        $.post(e.currentTarget.href)
                            .then((result) => {
                                if (result && result.success) {
                                    alert('Storage cleared');
                                } else {
                                    alert(result.error_message || 'Error!');
                                }
                            });
                    });
                });

                // Tool instance
                const initCustomTool = (fieldset, toolName) => {
                    const configInp = $('.tool-config', fieldset);
                    const applyBtn = $('.btn-config-apply', fieldset);
                    const clearBtn = $('.btn-config-clear', fieldset);
                    const resultRow = $('.result-row', fieldset);

                    const removeToolObject = () => {
                        if (window.customTools[toolName]) {
                            window.customTools[toolName].destroy();
                            delete window.customTools[toolName];
                            window.customTools[toolName] = null;
                        }
                        resultRow.html('');
                    };

                    const onExportComplete = (event, savedData, toolInstance) => {
                        console.log(savedData);
                        if (toolName === 'embroidery') {
                            if (savedData && (savedData.models || []).length) {
                                savedData.models.forEach((model) => {
                                    if (!model.filename || !model.data)
                                        return;

                                    const resImg = resultRow.find('img[src="' + model.filename + '"]');
                                    resImg.after($('<code class="thumbnail-json" />').html(JSON.stringify(model.data.items)));
                                })
                            }
                        }
                    }

                    clearBtn.off('click')
                        .on('click', (e) => {
                            e.preventDefault();

                            removeToolObject();
                            configInp.val('');
                            resultRow.addClass('invisible');
                        });

                    applyBtn.off('click')
                        .on('click', (e) => {
                            e.preventDefault();

                            let toolOptions = null;
                            if (!configInp.val().trim()) {
                                alert('Please copy/paste config from Products List page');
                                return;
                            }

                            try {
                                toolOptions = JSON.parse(configInp.val().trim());
                            } catch (error) {
                                alert('Invalid JSON-config');
                                return;
                            }

                            // destroy prev instance
                            removeToolObject();

                            // build new controls
                            const openToolBtn = $('<button type="button" class="btn btn-success mt-3 text-uppercase btn-tool-open" />')
                                                    .attr('id', toolName + '_open_btn')
                                                    .text('Customize ' + toolOptions.type);
                            const toolDataInp = $('<input type="hidden" class="inp-tool-data" value="" />').attr('id', toolName + '_data');
                            const toolResultElem = $('<div class="action_lbl mt-3"></div>').attr('id', toolName + '_tool_result');
                            resultRow.html('<legend class="fieldset-legend text-muted">"' + toolOptions.type + '" PDP Emulator:</legend>')
                                .append(openToolBtn)
                                .append(toolDataInp)
                                .append(toolResultElem)
                                .removeClass('invisible');

                            // define new config
                            const toolConfig = {
                                toolImagesBaseUrl: window.location.origin,    // baseURL for source tools images
                                resultImagesBaseUrl: null,  // baseURL for saved result images
                                exportURL: '{{ route('test.page.upload') }}',

                                targetBtn: "#" + openToolBtn.attr('id'),
                                resultInp: "#" + toolDataInp.attr('id'),
                                resultWrap: resultRow,
                                resultElem: "#" + toolResultElem.attr('id'),
                                additionalPrice: { "first": 0, "additional": 0 },
                                completeEventName: toolName + ":customizationTool:complete",
                                clearEventName: toolName + ":customizationTool:clear",
                                errorEventName: toolName + ":customizationTool:error",
                                dataStr: null,
                                productOptions: [{
                                    name: "Color",
                                    values: [{
                                        value: 'White',
                                        label: 'White',
                                        image: "data:image/svg+xml,%3C%3Fxml version='1.0' %3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.0' width='512px' height='512px' viewBox='0 0 512 512' xml:space='preserve'%3E%3Cg fill='%23f1f3f5' stroke='%23676767'%3E%3Cpath d='M255.997,81.921c-96.452,0-174.922,78.093-174.922,174.082 c0,95.986,78.47,174.076,174.922,174.076s174.923-78.09,174.923-174.076C430.92,160.014,352.449,81.921,255.997,81.921z M256.859,135.116c29.455,0,53.416,23.38,53.416,52.12c0,14.219-5.203,32.284-13.256,46.025 c-10.368,17.69-24.631,27.433-40.16,27.433c-15.533,0-29.797-9.742-40.165-27.432c-8.054-13.741-13.259-31.807-13.259-46.026 C203.436,158.496,227.402,135.116,256.859,135.116z M358.11,375.498c-0.88,0.884-2.074,1.381-3.321,1.381H157.373 c-2.584,0-4.68-2.092-4.686-4.676c-0.005-2.976-0.017-5.811-0.027-8.515c-0.225-57.883,0.791-59.529,54.311-88.107 c3.402-1.816,7.025-3.751,10.886-5.828c1.825-0.982,4.077-0.648,5.54,0.819l32.681,32.818l32.52-32.81 c1.462-1.476,3.721-1.813,5.548-0.827l5.95,3.199c29.021,15.594,43.588,23.421,51.351,35.251 c7.874,12.001,7.916,26.555,7.999,55.551c0.007,2.674,0.016,5.477,0.029,8.416C359.481,373.417,358.99,374.615,358.11,375.498z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M343.611,313.345c-6.457-9.841-20.324-17.293-47.951-32.138l-2.872-1.544 l-33.374,33.675c-0.879,0.887-2.075,1.385-3.323,1.387c-0.002,0-0.004,0-0.006,0c-1.245,0-2.44-0.496-3.32-1.379l-33.546-33.688 c-2.734,1.466-5.343,2.859-7.834,4.189c-25.249,13.481-37.922,20.249-43.736,29.668c-5.775,9.354-5.723,22.983-5.618,50.136 c0.006,1.258,0.01,2.543,0.015,3.856h188.04c-0.004-1.27-0.007-2.511-0.011-3.727C349.997,336.64,349.957,323.017,343.611,313.345 z M255.997,345.38c-4.955,0-8.976-4.001-8.976-8.936c0-4.936,4.021-8.94,8.976-8.94c4.962,0,8.981,4.005,8.981,8.94 C264.979,341.379,260.959,345.38,255.997,345.38z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M256.859,251.323c28.499,0,44.045-42.336,44.045-64.087 c0-23.572-19.758-42.75-44.045-42.75c-24.291,0-44.053,19.178-44.053,42.75C212.807,208.987,228.355,251.323,256.859,251.323z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M255.997,46.17c-116.259,0-210.843,94.131-210.843,209.833 c0,115.699,94.583,209.827,210.843,209.827c116.263,0,210.849-94.128,210.849-209.827C466.846,140.301,372.26,46.17,255.997,46.17 z M255.997,439.45c-101.619,0-184.293-82.294-184.293-183.447c0-101.156,82.674-183.453,184.293-183.453 s184.294,82.297,184.294,183.453C440.291,357.156,357.616,439.45,255.997,439.45z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3C/g%3E%3C/svg%3E%0A",
                                        hex: '#ffffff',
                                        selected: false
                                    }, {
                                        value: 'Gray',
                                        label: 'Gray',
                                        image: "data:image/svg+xml,%3C%3Fxml version='1.0' %3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.0' width='512px' height='512px' viewBox='0 0 512 512' xml:space='preserve'%3E%3Cg fill='%23cccccc'%3E%3Cpath d='M255.997,81.921c-96.452,0-174.922,78.093-174.922,174.082 c0,95.986,78.47,174.076,174.922,174.076s174.923-78.09,174.923-174.076C430.92,160.014,352.449,81.921,255.997,81.921z M256.859,135.116c29.455,0,53.416,23.38,53.416,52.12c0,14.219-5.203,32.284-13.256,46.025 c-10.368,17.69-24.631,27.433-40.16,27.433c-15.533,0-29.797-9.742-40.165-27.432c-8.054-13.741-13.259-31.807-13.259-46.026 C203.436,158.496,227.402,135.116,256.859,135.116z M358.11,375.498c-0.88,0.884-2.074,1.381-3.321,1.381H157.373 c-2.584,0-4.68-2.092-4.686-4.676c-0.005-2.976-0.017-5.811-0.027-8.515c-0.225-57.883,0.791-59.529,54.311-88.107 c3.402-1.816,7.025-3.751,10.886-5.828c1.825-0.982,4.077-0.648,5.54,0.819l32.681,32.818l32.52-32.81 c1.462-1.476,3.721-1.813,5.548-0.827l5.95,3.199c29.021,15.594,43.588,23.421,51.351,35.251 c7.874,12.001,7.916,26.555,7.999,55.551c0.007,2.674,0.016,5.477,0.029,8.416C359.481,373.417,358.99,374.615,358.11,375.498z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M343.611,313.345c-6.457-9.841-20.324-17.293-47.951-32.138l-2.872-1.544 l-33.374,33.675c-0.879,0.887-2.075,1.385-3.323,1.387c-0.002,0-0.004,0-0.006,0c-1.245,0-2.44-0.496-3.32-1.379l-33.546-33.688 c-2.734,1.466-5.343,2.859-7.834,4.189c-25.249,13.481-37.922,20.249-43.736,29.668c-5.775,9.354-5.723,22.983-5.618,50.136 c0.006,1.258,0.01,2.543,0.015,3.856h188.04c-0.004-1.27-0.007-2.511-0.011-3.727C349.997,336.64,349.957,323.017,343.611,313.345 z M255.997,345.38c-4.955,0-8.976-4.001-8.976-8.936c0-4.936,4.021-8.94,8.976-8.94c4.962,0,8.981,4.005,8.981,8.94 C264.979,341.379,260.959,345.38,255.997,345.38z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M256.859,251.323c28.499,0,44.045-42.336,44.045-64.087 c0-23.572-19.758-42.75-44.045-42.75c-24.291,0-44.053,19.178-44.053,42.75C212.807,208.987,228.355,251.323,256.859,251.323z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M255.997,46.17c-116.259,0-210.843,94.131-210.843,209.833 c0,115.699,94.583,209.827,210.843,209.827c116.263,0,210.849-94.128,210.849-209.827C466.846,140.301,372.26,46.17,255.997,46.17 z M255.997,439.45c-101.619,0-184.293-82.294-184.293-183.447c0-101.156,82.674-183.453,184.293-183.453 s184.294,82.297,184.294,183.453C440.291,357.156,357.616,439.45,255.997,439.45z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3C/g%3E%3C/svg%3E%0A",
                                        hex: '#676767',
                                        selected: true
                                    }, {
                                        value: 'Navy',
                                        label: 'Navy',
                                        image: "data:image/svg+xml,%3C%3Fxml version='1.0' %3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.0' width='512px' height='512px' viewBox='0 0 512 512' xml:space='preserve'%3E%3Cg fill='%23515f8b'%3E%3Cpath d='M255.997,81.921c-96.452,0-174.922,78.093-174.922,174.082 c0,95.986,78.47,174.076,174.922,174.076s174.923-78.09,174.923-174.076C430.92,160.014,352.449,81.921,255.997,81.921z M256.859,135.116c29.455,0,53.416,23.38,53.416,52.12c0,14.219-5.203,32.284-13.256,46.025 c-10.368,17.69-24.631,27.433-40.16,27.433c-15.533,0-29.797-9.742-40.165-27.432c-8.054-13.741-13.259-31.807-13.259-46.026 C203.436,158.496,227.402,135.116,256.859,135.116z M358.11,375.498c-0.88,0.884-2.074,1.381-3.321,1.381H157.373 c-2.584,0-4.68-2.092-4.686-4.676c-0.005-2.976-0.017-5.811-0.027-8.515c-0.225-57.883,0.791-59.529,54.311-88.107 c3.402-1.816,7.025-3.751,10.886-5.828c1.825-0.982,4.077-0.648,5.54,0.819l32.681,32.818l32.52-32.81 c1.462-1.476,3.721-1.813,5.548-0.827l5.95,3.199c29.021,15.594,43.588,23.421,51.351,35.251 c7.874,12.001,7.916,26.555,7.999,55.551c0.007,2.674,0.016,5.477,0.029,8.416C359.481,373.417,358.99,374.615,358.11,375.498z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M343.611,313.345c-6.457-9.841-20.324-17.293-47.951-32.138l-2.872-1.544 l-33.374,33.675c-0.879,0.887-2.075,1.385-3.323,1.387c-0.002,0-0.004,0-0.006,0c-1.245,0-2.44-0.496-3.32-1.379l-33.546-33.688 c-2.734,1.466-5.343,2.859-7.834,4.189c-25.249,13.481-37.922,20.249-43.736,29.668c-5.775,9.354-5.723,22.983-5.618,50.136 c0.006,1.258,0.01,2.543,0.015,3.856h188.04c-0.004-1.27-0.007-2.511-0.011-3.727C349.997,336.64,349.957,323.017,343.611,313.345 z M255.997,345.38c-4.955,0-8.976-4.001-8.976-8.936c0-4.936,4.021-8.94,8.976-8.94c4.962,0,8.981,4.005,8.981,8.94 C264.979,341.379,260.959,345.38,255.997,345.38z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M256.859,251.323c28.499,0,44.045-42.336,44.045-64.087 c0-23.572-19.758-42.75-44.045-42.75c-24.291,0-44.053,19.178-44.053,42.75C212.807,208.987,228.355,251.323,256.859,251.323z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M255.997,46.17c-116.259,0-210.843,94.131-210.843,209.833 c0,115.699,94.583,209.827,210.843,209.827c116.263,0,210.849-94.128,210.849-209.827C466.846,140.301,372.26,46.17,255.997,46.17 z M255.997,439.45c-101.619,0-184.293-82.294-184.293-183.447c0-101.156,82.674-183.453,184.293-183.453 s184.294,82.297,184.294,183.453C440.291,357.156,357.616,439.45,255.997,439.45z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3C/g%3E%3C/svg%3E%0A",
                                        hex: '#515f8b',
                                        selected: false
                                    }, {
                                        value: 'Maroon',
                                        label: 'Maroon',
                                        image: "data:image/svg+xml,%3C%3Fxml version='1.0' %3F%3E%3Csvg xmlns='http://www.w3.org/2000/svg' version='1.0' width='512px' height='512px' viewBox='0 0 512 512' xml:space='preserve'%3E%3Cg fill='%23592932'%3E%3Cpath d='M255.997,81.921c-96.452,0-174.922,78.093-174.922,174.082 c0,95.986,78.47,174.076,174.922,174.076s174.923-78.09,174.923-174.076C430.92,160.014,352.449,81.921,255.997,81.921z M256.859,135.116c29.455,0,53.416,23.38,53.416,52.12c0,14.219-5.203,32.284-13.256,46.025 c-10.368,17.69-24.631,27.433-40.16,27.433c-15.533,0-29.797-9.742-40.165-27.432c-8.054-13.741-13.259-31.807-13.259-46.026 C203.436,158.496,227.402,135.116,256.859,135.116z M358.11,375.498c-0.88,0.884-2.074,1.381-3.321,1.381H157.373 c-2.584,0-4.68-2.092-4.686-4.676c-0.005-2.976-0.017-5.811-0.027-8.515c-0.225-57.883,0.791-59.529,54.311-88.107 c3.402-1.816,7.025-3.751,10.886-5.828c1.825-0.982,4.077-0.648,5.54,0.819l32.681,32.818l32.52-32.81 c1.462-1.476,3.721-1.813,5.548-0.827l5.95,3.199c29.021,15.594,43.588,23.421,51.351,35.251 c7.874,12.001,7.916,26.555,7.999,55.551c0.007,2.674,0.016,5.477,0.029,8.416C359.481,373.417,358.99,374.615,358.11,375.498z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M343.611,313.345c-6.457-9.841-20.324-17.293-47.951-32.138l-2.872-1.544 l-33.374,33.675c-0.879,0.887-2.075,1.385-3.323,1.387c-0.002,0-0.004,0-0.006,0c-1.245,0-2.44-0.496-3.32-1.379l-33.546-33.688 c-2.734,1.466-5.343,2.859-7.834,4.189c-25.249,13.481-37.922,20.249-43.736,29.668c-5.775,9.354-5.723,22.983-5.618,50.136 c0.006,1.258,0.01,2.543,0.015,3.856h188.04c-0.004-1.27-0.007-2.511-0.011-3.727C349.997,336.64,349.957,323.017,343.611,313.345 z M255.997,345.38c-4.955,0-8.976-4.001-8.976-8.936c0-4.936,4.021-8.94,8.976-8.94c4.962,0,8.981,4.005,8.981,8.94 C264.979,341.379,260.959,345.38,255.997,345.38z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M256.859,251.323c28.499,0,44.045-42.336,44.045-64.087 c0-23.572-19.758-42.75-44.045-42.75c-24.291,0-44.053,19.178-44.053,42.75C212.807,208.987,228.355,251.323,256.859,251.323z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3Cpath d='M255.997,46.17c-116.259,0-210.843,94.131-210.843,209.833 c0,115.699,94.583,209.827,210.843,209.827c116.263,0,210.849-94.128,210.849-209.827C466.846,140.301,372.26,46.17,255.997,46.17 z M255.997,439.45c-101.619,0-184.293-82.294-184.293-183.447c0-101.156,82.674-183.453,184.293-183.453 s184.294,82.297,184.294,183.453C440.291,357.156,357.616,439.45,255.997,439.45z' style='fill-rule:evenodd;clip-rule:evenodd;'/%3E%3C/g%3E%3C/svg%3E%0A",
                                        hex: '#592932',
                                        selected: false
                                    }]
                                }],
                                toolOptions: toolOptions
                            };

                            switch (toolName) {
                                case 'patches':
                                    window.customTools[toolName] = new PatchesToolPopup(toolConfig);
                                    break;
                                case 'embroidery':
                                    window.customTools[toolName] = new EmbroideryToolPopup(toolConfig);
                                    break;
                                default:
                                    toolConfig.additionalPrice = { "first": 0, "additional": 10 };
                                    window.customTools[toolName] = new CustomizationToolPopup(toolConfig);
                                    break;
                            }

                            $(document).off(toolConfig.completeEventName)
                                .on(toolConfig.completeEventName, onExportComplete);
                        });
                };
            }(jQuery));
        </script>
    @endpush
@endonce
